import { Client, LocalAuth } from 'whatsapp-web.js';

class WhatsAppService {
  public client: Client | null = null;
  public qrCode: string | null = null;
  public status: 'INITIALIZING' | 'QR_READY' | 'CONNECTED' | 'DISCONNECTED' = 'DISCONNECTED';
  private queueInterval: NodeJS.Timeout | null = null;
  private isProcessingQueue = false;

  constructor() {
    if (typeof window !== 'undefined') return;

    // Avoid initializing during Next.js build or export phases
    const isBuildPhase =
      process.env.NEXT_PHASE === 'phase-production-build' ||
      process.env.NEXT_PHASE === 'phase-export' ||
      process.argv.includes('build') ||
      process.env.IS_BUILD === 'true';

    if (isBuildPhase) {
      console.log('Skipping WhatsApp initialization during build/export phase.');
      return;
    }

    this.initialize();
  }

  public initialize() {
    if (typeof window !== 'undefined') return;
    if (this.status === 'INITIALIZING' || this.status === 'CONNECTED') {
      console.log('WhatsApp already initialized or connecting, skipping.');
      return;
    }

    console.log('Initializing WhatsApp Client...');
    this.status = 'INITIALIZING';
    this.qrCode = null;

    try {
      if (this.client) {
        this.client.destroy().catch(() => {});
        this.client = null;
      }

      this.client = new Client({
        authStrategy: new LocalAuth(),
        puppeteer: {
          headless: true,
          args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
          ],
          executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
        },
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      });

      this.client.on('qr', (qr) => {
        console.log('QR Code generated, ready for scanning.');
        this.qrCode = qr;
        this.status = 'QR_READY';
      });

      this.client.on('ready', () => {
        console.log('WhatsApp Client is ready!');
        this.status = 'CONNECTED';
        this.qrCode = null;
        
        // Start background queue processing interval (every 30 seconds)
        this.startQueueInterval();
        
        // Auto-send any messages that were queued while disconnected
        this.processQueue();
      });

      this.client.on('authenticated', () => {
        console.log('WhatsApp Authenticated!');
      });

      this.client.on('auth_failure', (msg) => {
        console.error('WhatsApp Authentication failure:', msg);
        this.status = 'DISCONNECTED';
        this.stopQueueInterval();
        this.client = null;
      });

      this.client.on('disconnected', (reason) => {
        console.log('WhatsApp Client disconnected:', reason);
        this.status = 'DISCONNECTED';
        this.stopQueueInterval();
        this.client = null;
      });

      this.client.initialize().catch((err) => {
        console.error('WhatsApp initialize error:', err?.message || err);
        this.status = 'DISCONNECTED';
        this.stopQueueInterval();
        this.client = null;
      });

    } catch (error) {
      console.error('Failed to create WhatsApp client:', error);
      this.status = 'DISCONNECTED';
      this.stopQueueInterval();
      this.client = null;
    }
  }

  public async disconnect() {
    this.status = 'DISCONNECTED';
    this.qrCode = null;
    this.stopQueueInterval();
    if (this.client) {
      try { await this.client.logout(); } catch (_) {}
      try { await this.client.destroy(); } catch (_) {}
      this.client = null;
    }
  }

  private startQueueInterval() {
    this.stopQueueInterval();
    this.queueInterval = setInterval(() => {
      if (this.status === 'CONNECTED') {
        this.processQueue();
      }
    }, 30000); // Check every 30 seconds
  }

  private stopQueueInterval() {
    if (this.queueInterval) {
      clearInterval(this.queueInterval);
      this.queueInterval = null;
    }
  }

  public async sendMessage(to: string, message: string): Promise<boolean> {
    if (this.status !== 'CONNECTED' || !this.client) {
      return false;
    }
    try {
      let targetJid = to.includes('@c.us') ? to : `${to}@c.us`;
      
      // Resolve the actual LID/JID using getNumberId
      const cleanNumber = to.split('@')[0];
      try {
        const numberId = await this.client.getNumberId(cleanNumber);
        if (numberId) {
          targetJid = numberId._serialized;
        } else {
          console.warn(`[WhatsApp] Number ${cleanNumber} not found on WhatsApp.`);
          return false;
        }
      } catch (err: any) {
        console.error(`[WhatsApp] Failed to get JID for number ${cleanNumber}:`, err?.message || err);
      }

      await this.client.sendMessage(targetJid, message);
      console.log(`Message successfully sent to ${targetJid}`);
      return true;
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error);
      return false;
    }
  }

  /**
   * Processes the pending WhatsApp message queue.
   * Called automatically when WhatsApp connects or periodically.
   */
  public async processQueue() {
    if (this.isProcessingQueue) return;
    if (this.status !== 'CONNECTED' || !this.client) return;

    this.isProcessingQueue = true;
    try {
      const { getCollection } = await import('@/lib/db');
      const queueColl = await getCollection('whatsapp_queue');
      
      // Find unsent messages with fewer than 5 attempts
      const pending = await queueColl.find({
        sent: false,
        $or: [
          { attempts: { $exists: false } },
          { attempts: { $lt: 5 } }
        ]
      }).toArray();

      if (pending.length === 0) return;
      console.log(`Processing ${pending.length} queued WhatsApp message(s)...`);

      for (const item of pending) {
        const attempts = (item.attempts || 0) + 1;
        try {
          // Update attempts count and last attempt timestamp first to prevent loops
          await queueColl.updateOne(
            { _id: item._id },
            { 
              $set: { 
                attempts,
                lastAttemptAt: new Date()
              } 
            }
          );

          const success = await this.sendMessage(item.phone, item.message);
          if (success) {
            await queueColl.updateOne(
              { _id: item._id },
              { $set: { sent: true, sentAt: new Date() } }
            );
          } else {
            await queueColl.updateOne(
              { _id: item._id },
              { $set: { error: 'Failed to send message (unknown reason or invalid number)' } }
            );
          }
        } catch (err: any) {
          console.error(`Failed to send queued message ${item._id}:`, err);
          await queueColl.updateOne(
            { _id: item._id },
            { $set: { error: err?.message || String(err) } }
          );
        }
      }
      console.log('Queue processing complete.');
    } catch (err) {
      console.error('Failed to process WhatsApp queue:', err);
    } finally {
      this.isProcessingQueue = false;
    }
  }
}

// Global singleton pattern to avoid multiple instances in Next.js
const globalForWhatsApp = globalThis as unknown as {
  whatsappService: WhatsAppService | undefined;
};

export const whatsappService =
  globalForWhatsApp.whatsappService ?? new WhatsAppService();

// Always store in globalThis to prevent multiple initializations in production
globalForWhatsApp.whatsappService = whatsappService;

import { Client, LocalAuth } from 'whatsapp-web.js';

class WhatsAppService {
  public client: Client | null = null;
  public qrCode: string | null = null;
  public status: 'INITIALIZING' | 'QR_READY' | 'CONNECTED' | 'DISCONNECTED' = 'INITIALIZING';

  constructor() {
    this.initialize();
  }

  private initialize() {
    console.log('Initializing WhatsApp Client...');
    
    // We only want to initialize on the server side
    if (typeof window !== 'undefined') return;

    try {
      this.client = new Client({
        authStrategy: new LocalAuth(),
        puppeteer: {
          args: ['--no-sandbox', '--disable-setuid-sandbox'],
        }
      });

      this.client.on('qr', (qr) => {
        console.log('QR Code generated, ready for scanning.');
        this.qrCode = qr;
        this.status = 'QR_READY';
      });

      this.client.on('ready', () => {
        console.log('WhatsApp Client is ready!');
        this.status = 'CONNECTED';
        this.qrCode = null; // Clear QR code as it's no longer needed
      });

      this.client.on('authenticated', () => {
        console.log('WhatsApp Authenticated!');
      });

      this.client.on('auth_failure', (msg) => {
        console.error('WhatsApp Authentication failure:', msg);
        this.status = 'DISCONNECTED';
      });

      this.client.on('disconnected', (reason) => {
        console.log('WhatsApp Client disconnected:', reason);
        this.status = 'DISCONNECTED';
        this.client?.initialize(); // Attempt to reconnect
      });

      this.client.initialize();
    } catch (error) {
      console.error('Failed to initialize WhatsApp client:', error);
      this.status = 'DISCONNECTED';
    }
  }

  public async sendMessage(to: string, message: string) {
    if (this.status !== 'CONNECTED' || !this.client) {
      console.error('Cannot send message: WhatsApp client is not connected.');
      return false;
    }

    try {
      // Ensure the number is formatted correctly (e.g., ends with @c.us for regular numbers)
      const formattedNumber = to.includes('@c.us') ? to : `${to}@c.us`;
      await this.client.sendMessage(formattedNumber, message);
      console.log(`Message sent to ${to}`);
      return true;
    } catch (error) {
      console.error('Failed to send WhatsApp message:', error);
      return false;
    }
  }
}

// Global singleton pattern to avoid multiple instances in Next.js development
const globalForWhatsApp = globalThis as unknown as {
  whatsappService: WhatsAppService | undefined;
};

export const whatsappService =
  globalForWhatsApp.whatsappService ?? new WhatsAppService();

if (process.env.NODE_ENV !== 'production') {
  globalForWhatsApp.whatsappService = whatsappService;
}

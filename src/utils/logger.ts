type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogStyles {
  badge: string;
  header: string;
  message?: string;
}

const LOG_STYLES: Record<LogLevel, LogStyles> = {
  info: {
    badge: 'background: #2196F3; color: white; border-radius: 3px; padding: 2px 5px;',
    header: 'color: #2196F3; font-weight: bold;',
    message: 'color: #666;'
  },
  warn: {
    badge: 'background: #FFC107; color: white; border-radius: 3px; padding: 2px 5px;',
    header: 'color: #FFC107; font-weight: bold;',
    message: 'color: #666;'
  },
  error: {
    badge: 'background: #F44336; color: white; border-radius: 3px; padding: 2px 5px;',
    header: 'color: #F44336; font-weight: bold;',
    message: 'color: #666;'
  },
  debug: {
    badge: 'background: #9C27B0; color: white; border-radius: 3px; padding: 2px 5px;',
    header: 'color: #9C27B0; font-weight: bold;',
    message: 'color: #666;'
  }
};

class Logger {
  private readonly context: string;
  private isDevMode: boolean;

  constructor(context: string) {
    this.context = context;
    this.isDevMode = process.env.NODE_ENV === 'development';
  }

  private log(level: LogLevel, message: string, ...args: any[]) {
    if (!this.isDevMode) return;

    const timestamp = new Date().toISOString();
    const styles = LOG_STYLES[level];

    // Format principal du message
    console.groupCollapsed(
      `%c${level.toUpperCase()}%c ${this.context} %c${message}`,
      styles.badge,
      styles.header,
      styles.message || ''
    );

    // Afficher le timestamp
    console.log(
      '%cTimestamp%c %s',
      'font-weight: bold; color: #888;',
      'color: #888;',
      timestamp
    );

    // Afficher les détails si présents
    if (args.length > 0) {
      console.log(
        '%cDetails%c',
        'font-weight: bold; color: #888;',
        'color: #888;'
      );
      args.forEach((arg) => {
        if (arg instanceof Error) {
          console.log('%cError Stack:', 'color: #F44336;', arg.stack);
        } else {
          console.dir(arg);
        }
      });
    }

    console.groupEnd();
  }

  info(message: string, ...args: any[]) {
    this.log('info', message, ...args);
  }

  warn(message: string, ...args: any[]) {
    this.log('warn', message, ...args);
  }

  error(message: string, ...args: any[]) {
    this.log('error', message, ...args);
  }

  debug(message: string, ...args: any[]) {
    this.log('debug', message, ...args);
  }

  // Méthode utilitaire pour créer une instance pour un contexte spécifique
  static getLogger(context: string): Logger {
    return new Logger(context);
  }
}

export const createLogger = (context: string) => Logger.getLogger(context);
export const logger = Logger.getLogger('App');

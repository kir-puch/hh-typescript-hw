interface SuccessNotification {
    type: 'success';
    message: string;
    duration: number;
}

interface ErrorNotification {
    type: 'error';
    message: string;
    retry: boolean;
    errorCode: number;
}

interface WarningNotification {
    type: 'warning';
    message: string;
}

// "Notification" conflicts with some internal ts def, so renamed to MyNotification
type MyNotification = SuccessNotification | ErrorNotification | WarningNotification;

const NOTIFICATION_CONFIG = {
    success: {icon: 'V', color: '#0f0'},
    error: {icon: 'X', color: '#f00'},
    warning: {icon: '!️', color: '#ff0'},
} satisfies Record<MyNotification['type'], { icon: string; color: string }>;


function assertNever(x: never): never {
    throw new Error(`type error: unhandled notification type: ${typeof x}`);
}

function renderNotification(n: MyNotification): string {
    switch (n.type) {
        case 'success':
            return `${NOTIFICATION_CONFIG.success.icon} ${n.message} (${n.duration}ms)`;
        case 'warning':
            return `${NOTIFICATION_CONFIG.warning.icon} ${n.message}`;
        case 'error':
            return `${NOTIFICATION_CONFIG.error.icon} ${n.message} [${n.errorCode}]`;
        default:
            // ts compiler wont narrow the type to 'never' if a case hasnt been handled,
            // thus breaking the 'never' arg requirement and will not compile

            // this is very handy, love ts for these kind of features
            return assertNever(n);
    }
}

function isErrorNotification(n: MyNotification): n is ErrorNotification {
    return n.type === 'error';
}

type NotificationPreview = Pick<Extract<MyNotification, { message: string }>, 'type' | 'message'>;

type NotificationWithoutMeta = Omit<ErrorNotification, 'errorCode'>;

type TrackedNotification = MyNotification & {
    id: string;
    createdDate: Date;
    readDate?: Date;
};

function getUnread(notifications: TrackedNotification[]): TrackedNotification[] {
    return notifications.filter(n => n.readDate === undefined);
}
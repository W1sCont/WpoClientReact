export const VideoSourceType = {
    localFile: 1,
    externalUrl: 2
} as const

export const UserRole = {
    Unconfirmed: 1,
    User: 2,
    Moderator: 3,
    Admin: 4,
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const UserRoleLabel: Record<UserRole, string> = {
    [UserRole.Unconfirmed]: 'Unconfirmed',
    [UserRole.User]: 'User',
    [UserRole.Moderator]: 'Moderator',
    [UserRole.Admin]: 'Admin',
};

export type Video = {
    id: number,
    title: string,
    urlOrPath: string,
    sourceType: (typeof VideoSourceType)[keyof typeof VideoSourceType],
    yhumbnailUrlOrPath?: string,
    createdAt: string,
    description?: string,
    duration: string,
    isApproved: boolean,
    isPublished: boolean,
    allowDownload: boolean,
    viewCount: number,
    category: string,
    user: string
}

export type User = {
    id: number,
    name: string,
    surname: string,
    email: string,
    login: string,
    createdAt: string,
    role: (typeof UserRole)[keyof typeof UserRole],
    isPublished: boolean,
    isApproved: boolean
}

export type Category = {
    id: number,
    name: string,
    videos: Video[]
}

export type Project = {
    Users: User[],
    Categories: Category[],
    Videos: Video[]
}

export type Action =
    | { type: 'LOAD'; payload: Project }

    | { type: 'ADD_USER'; payload: User }
    | { type: 'UPDATE_USER'; payload: User }
    | { type: 'DELETE_USER'; payload: number }

    | { type: 'ADD_CATEGORY'; payload: Category }
    | { type: 'UPDATE_CATEGORY'; payload: Category }
    | { type: 'DELETE_CATEGORY'; payload: number }

    | { type: 'ADD_VIDEO'; payload: Video }
    | { type: 'UPDATE_VIDEO'; payload: Video }
    | { type: 'DELETE_VIDEO'; payload: number };
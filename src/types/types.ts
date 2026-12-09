export const VideoSourceType = {
        LocalFile: 1,
        ExternalUrl: 2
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
    Id: number,
    Title: string,
    UrlOrPath: string,
    SourceType: (typeof VideoSourceType)[keyof typeof VideoSourceType],
    ThumbnailUrlOrPath?: string,
    CreatedAt: string,
    Description?: string,
    Duration: string,
    IsApproved: boolean,
    IsPublished: boolean,
    AllowDownload: boolean,
    ViewCount: number,
    Category: string,
    User: string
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
    Id: number,
    Name: string,
    Videos: Video[]
}
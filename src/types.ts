export type UserRequest = {
    id: string;
    title: string;
    description: string;
    tags: [string];
    date: Date;
    speciality: string;
}

export type Project = {
    id: string;
    title: string;
    previewImage: string;
    desription: string;
    links?: {
        github?: string;
        figma?: string;
        origin?: string;
    }
}

export type User = {
    id: string;
    name: string;
    age: Date;
    speciality: string;
    experience: number;
    description: string;
    links: {
        github?: string;
        telegram?: string;
        gmail?: string;
        discord?: string;
    };
    projects: [Project];
}
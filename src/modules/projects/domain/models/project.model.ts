export class Project {
    constructor(
        public readonly id: string | null,
        public name: string,
        public color: string,
        public description: string,
        public createdAt?: Date,
        public updatedAt?: Date,
        public count?: number,
    ) { }
}

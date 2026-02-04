export class Consultant {
    constructor(
        public id: string | null,
        public name: string,
        public role: string,
        public email: string,
        public phone: string,
        public skills: string[],
        public createdAt?: Date,
        public updatedAt?: Date,
    ) { }
}




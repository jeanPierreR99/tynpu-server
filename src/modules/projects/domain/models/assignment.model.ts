import { Consultant } from "../../../consultants/domain/models/consultant.model";

export class Assignment {
    constructor(
        public readonly id: string | null,
        public readonly consultantId: string,
        public readonly projectId: string,
        public readonly startTime: string, // format HH:mm
        public readonly endTime: string,   // format HH:mm
        public createdAt?: Date,
        public consultant?: Consultant,
    ) { }
}

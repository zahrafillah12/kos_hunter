import { KosService } from './kos.service';
import { CreateKosDto } from './dto/create-kos.dto';
import { UpdateKosDto } from './dto/update-kos.dto';
export declare class KosController {
    private service;
    constructor(service: KosService);
    create(dto: CreateKosDto): import(".prisma/client").Prisma.Prisma__KosClient<{
        name: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        address: string;
        price: number;
        gender: string;
        ownerId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(gender?: string): import(".prisma/client").Prisma.PrismaPromise<({
        owner: {
            name: string;
            email: string;
            password: string;
            role: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
    } & {
        name: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        address: string;
        price: number;
        gender: string;
        ownerId: number;
    })[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__KosClient<({
        comment: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            message: string;
            reply: string | null;
            userId: number;
            kosId: number;
        }[];
        owner: {
            name: string;
            email: string;
            password: string;
            role: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
    } & {
        name: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        address: string;
        price: number;
        gender: string;
        ownerId: number;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateKosDto): import(".prisma/client").Prisma.Prisma__KosClient<{
        name: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        address: string;
        price: number;
        gender: string;
        ownerId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    delete(id: string): import(".prisma/client").Prisma.Prisma__KosClient<{
        name: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        address: string;
        price: number;
        gender: string;
        ownerId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}

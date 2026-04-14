import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
export declare class CommentController {
    private service;
    constructor(service: CommentService);
    create(dto: CreateCommentDto): import(".prisma/client").Prisma.Prisma__CommentClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        message: string;
        reply: string | null;
        userId: number;
        kosId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        user: {
            name: string;
            email: string;
            password: string;
            role: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
        kos: {
            name: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            address: string;
            price: number;
            gender: string;
            ownerId: number;
        };
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        message: string;
        reply: string | null;
        userId: number;
        kosId: number;
    })[]>;
    reply(id: string, dto: UpdateCommentDto): import(".prisma/client").Prisma.Prisma__CommentClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        message: string;
        reply: string | null;
        userId: number;
        kosId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    delete(id: string): import(".prisma/client").Prisma.Prisma__CommentClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        message: string;
        reply: string | null;
        userId: number;
        kosId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}

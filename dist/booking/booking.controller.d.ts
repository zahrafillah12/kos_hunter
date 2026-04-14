import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
export declare class BookingController {
    private service;
    constructor(service: BookingService);
    create(dto: CreateBookingDto): import(".prisma/client").Prisma.Prisma__BookingClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        kosId: number;
        status: string;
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
        userId: number;
        kosId: number;
        status: string;
    })[]>;
    update(id: string, dto: UpdateBookingDto): import(".prisma/client").Prisma.Prisma__BookingClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        kosId: number;
        status: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    delete(id: string): import(".prisma/client").Prisma.Prisma__BookingClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        kosId: number;
        status: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}

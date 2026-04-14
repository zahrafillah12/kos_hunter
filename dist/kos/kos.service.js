"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let KosService = class KosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(dto) {
        return this.prisma.kos.create({
            data: dto,
        });
    }
    findAll(gender) {
        return this.prisma.kos.findMany({
            where: gender ? { gender } : {},
            include: {
                owner: true,
            },
        });
    }
    findOne(id) {
        return this.prisma.kos.findUnique({
            where: { id },
            include: {
                owner: true,
                comment: true,
            },
        });
    }
    update(id, dto) {
        return this.prisma.kos.update({
            where: { id },
            data: dto,
        });
    }
    delete(id) {
        return this.prisma.kos.delete({
            where: { id },
        });
    }
};
exports.KosService = KosService;
exports.KosService = KosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], KosService);
//# sourceMappingURL=kos.service.js.map
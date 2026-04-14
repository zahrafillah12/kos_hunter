"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const kos_service_1 = require("./kos.service");
describe('KosService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [kos_service_1.KosService],
        }).compile();
        service = module.get(kos_service_1.KosService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=kos.service.spec.js.map
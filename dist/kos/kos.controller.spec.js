"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const kos_controller_1 = require("./kos.controller");
describe('KosController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [kos_controller_1.KosController],
        }).compile();
        controller = module.get(kos_controller_1.KosController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=kos.controller.spec.js.map
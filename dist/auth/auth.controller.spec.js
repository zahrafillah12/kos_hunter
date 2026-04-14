"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const auth_controller_1 = require("./auth.controller");
const node_test_1 = require("node:test");
(0, node_test_1.describe)('AuthController', () => {
    let controller;
    (0, node_test_1.beforeEach)(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [auth_controller_1.AuthController],
        }).compile();
        controller = module.get(auth_controller_1.AuthController);
    });
    (0, node_test_1.it)('should be defined', () => {
        exports(controller).toBeDefined();
    });
});
//# sourceMappingURL=auth.controller.spec.js.map
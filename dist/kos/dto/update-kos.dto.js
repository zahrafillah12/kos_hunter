"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateKosDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_kos_dto_1 = require("./create-kos.dto");
class UpdateKosDto extends (0, mapped_types_1.PartialType)(create_kos_dto_1.CreateKosDto) {
}
exports.UpdateKosDto = UpdateKosDto;
//# sourceMappingURL=update-kos.dto.js.map
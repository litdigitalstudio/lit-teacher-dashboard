import { Controller } from "@tsed/di";
import { Get } from "@tsed/schema";
import { OperationId } from "@tsed/schema";

@Controller("/health")
export class HealthController {
  @Get("/")
  @OperationId("getHealth")
  get() {
    return "ok";
  }
}

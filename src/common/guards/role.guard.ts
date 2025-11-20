import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Reflector } from "@nestjs/core";
import { UserRole } from 'generated/prisma/client';
import { Observable } from "rxjs";
import { ROLES_KEY } from "../decorators/roles.decorator";

@Injectable()
export class RoleGuard implements CanActivate{
    constructor(private config: ConfigService, private reflector: Reflector){}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY,[
            context.getHandler(),
            context.getClass()
        ]);
        console.log("ROLE:", requiredRoles)
        if(!requiredRoles || requiredRoles.length == 0){
            return true;
        }

        const {user} = context.switchToHttp().getRequest();
        console.log(user.role);
        if(!user || !requiredRoles.includes(user.role)) {
            throw new ForbiddenException("You cannot access this route")
        };

        return requiredRoles.includes(user.role);
    } 
}
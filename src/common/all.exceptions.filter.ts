import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();
        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Error interno del servidor';
        let details: string | string[] | undefined;

        // 🔹 Log del error completo en consola
        console.error('🔥 Error capturado:', exception);

        // 🧩 Caso 1: Excepciones NestJS (BadRequest, NotFound, Conflict, etc.)
        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const res = exception.getResponse();

            if (typeof res === 'string') {
                message = res;
            } else if (typeof res === 'object' && res !== null) {
                message = (res as any).message || message;
                details = (res as any).errors || undefined;
            }
        }

        // 🧩 Caso 2: Errores de validación (class-validator)
        else if (
            exception?.response?.message &&
            Array.isArray(exception.response.message)
        ) {
            status = HttpStatus.BAD_REQUEST;
            message = 'Error de validación';
            details = exception.response.message;
        }

        // 🧩 Caso 3: Errores de base de datos (TypeORM)
        else if (exception.code) {
            switch (exception.code) {
                case 'ER_DUP_ENTRY':
                case '1062':
                    status = HttpStatus.CONFLICT;
                    message = 'Ya existe un registro con ese valor único';
                    break;
                case 'ER_NO_REFERENCED_ROW_2':
                case '1452':
                    status = HttpStatus.CONFLICT;
                    message = 'No se puede crear/actualizar: referencia no válida';
                    break;
                case 'ER_BAD_NULL_ERROR':
                case '1048':
                    status = HttpStatus.BAD_REQUEST;
                    message = 'Falta un campo obligatorio';
                    break;
                case 'ER_ROW_IS_REFERENCED_2':
                case '1451':
                    status = HttpStatus.CONFLICT;
                    message = 'No se puede eliminar: el registro está en uso';
                    break;
                case 'ER_PARSE_ERROR':
                case '1064':
                    status = HttpStatus.BAD_REQUEST;
                    message = 'Error de sintaxis SQL';
                    break;

                default:
                    status = HttpStatus.INTERNAL_SERVER_ERROR;
                    message = 'Error de base de datos';
                    break;
            }
        }

        // 🧩 Caso 4: Otros errores desconocidos (programación, runtime, etc.)
        else if (exception?.message) {
            message = exception.message;
        }

        // 🔹 Respuesta final clara
        response.status(status).json({
            statusCode: status,
            message,
            details,
            path: request.url,
            timestamp: new Date().toISOString(),
        });
    }
}
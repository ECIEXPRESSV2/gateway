import { Controller, Get, Header, NotFoundException, Param } from '@nestjs/common';

/**
 * Responde al challenge HTTP-01 de Let's Encrypt para renovar el certificado del
 * Application Gateway (dominio *.cloudapp.azure.com, sin DNS propio -> no se puede
 * validar por DNS-01). ACME_CHALLENGE_TOKEN/ACME_CHALLENGE_RESPONSE se cargan como env
 * vars temporales solo durante la renovación; si no están seteadas, 404 siempre.
 * Ver infra/README.md para el procedimiento completo de renovación.
 */
@Controller('.well-known/acme-challenge')
export class AcmeController {
  @Get(':token')
  @Header('Content-Type', 'text/plain')
  get(@Param('token') token: string): string {
    const expectedToken = process.env['ACME_CHALLENGE_TOKEN'];
    const response = process.env['ACME_CHALLENGE_RESPONSE'];

    if (!expectedToken || !response || token !== expectedToken) {
      throw new NotFoundException();
    }

    return response;
  }
}

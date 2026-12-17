import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { AtribuicaoTecnicoService } from './atribuicaoTecnico.service';
import { AtribuirTecnicoDto } from './dtos/atribuirTecnicoDtos';
import { AtualizarAtribuicaoDto } from './dtos/atualizarAtribuicaoDto ';
import { AuthTokenGuard } from '../auth/guards/auth-token.guad';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(AuthTokenGuard, RolesGuard) // Aplica o guard de autenticação a todas as rotas deste controlador 
@Controller('atribuicaoTecnicos')
export class AtribuicaoController {
  constructor(
    private readonly atribuicaoService: AtribuicaoTecnicoService,
  ) { }

  // Vincular técnico
  @Roles('admin')
  @Post('ocorrencia/:idOcor/vincularTecnico')
  async vincularTecnico(
    @Param('idOcor', ParseIntPipe) idOcor: number,
    @Body() dto: AtribuirTecnicoDto,
  ) {
    return this.atribuicaoService.vincularTecnico(
      idOcor,
      dto
    );
  }

  // Lista os técnicos vinculados na ocorrência
  @Roles('admin', 'tecnico', 'funcionario')
  @Get('ocorrencia/:idOcor/tecnicos')
  async listarTecnicosDaOcorrencia(
    @Param('idOcor', ParseIntPipe) idOcor: number
  ) {
    return this.atribuicaoService.listarTecnicoDaOcorrencia(idOcor);
  }

  // Listar ocorrências do técnico
  @Roles('admin', 'tecnico', 'funcionario')
  @Get('tecnico/:idUser/ocorrencias')
  async listarOcorrenciasDoTecnico(
    @Param('idUser', ParseIntPipe) idUser: number
  ) {
    return this.atribuicaoService.listarOcorrenciaDoTecnico(idUser);
  }

  @Roles('admin')
  @Delete('/:idOcorUser/desvincular')
  async desvincularTecnico(
    @Param('idOcorUser', ParseIntPipe) idOcorUser: number
  ) {
    return this.atribuicaoService.desvincularTecnico(idOcorUser);
  }

  // Técnico assume uma ocorrência
  @Roles('tecnico')
  @Post('/:idOcor/assumirOcor')
  async assumirOcor(
    @Param('idOcor', ParseIntPipe) idOcor: number,
    @Req() req: Request
  ) {
    return this.atribuicaoService.assumirOcorrencia(idOcor, req['user'].id_user);
  }

  // Lista a quantidade de vinculos técnico/ocorrência
  @Roles('admin')
  @Get('listarVinculos')
  async listarVinculos() {
    return this.atribuicaoService.listarVinculos();
  }

}
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiExcludeController, ApiTags } from '@nestjs/swagger';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';

import { ApiKeyService } from '@utils/api-key/api-key.service';
import { JwtAuthGuard } from '@utils/auth/guards/jwt-auth.guard';
import { JwtAuthenticatedRequest } from '@utils/auth/types';
import { JwtBearer, SHOW_CONTROLLER_IN_SWAGGER } from '@utils/header';

const CONTROLLER_NAME = `user`;
@ApiTags(CONTROLLER_NAME)
@JwtBearer
@ApiExcludeController(SHOW_CONTROLLER_IN_SWAGGER)
@UseGuards(JwtAuthGuard)
@Controller(CONTROLLER_NAME)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly apiKeyService: ApiKeyService,
  ) {}

  @Get()
  async findOne(@Request() req: JwtAuthenticatedRequest) {
    try {
      const user = await this.usersService.findOne(req.user.userId);
      if (!user) {
        throw new HttpException(`Error: No user found`, HttpStatus.NOT_FOUND);
      }
      return user;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Error: Failed to retrieve user`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Patch()
  async update(
    @Request() req: JwtAuthenticatedRequest,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    try {
      if (!req.user.userId) {
        throw new HttpException(`Error: No user found`, HttpStatus.NOT_FOUND);
      }
      return await this.usersService.update(req.user.userId, updateUserDto);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Error: Failed to update user`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete()
  async remove(@Request() req: JwtAuthenticatedRequest) {
    try {
      if (!req.user.userId) {
        throw new HttpException(`Error: No user found`, HttpStatus.NOT_FOUND);
      }
      return await this.usersService.remove(req.user.userId);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Error: Failed to delete user`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('api-keys')
  async getApiKeys(@Request() req: JwtAuthenticatedRequest) {
    try {
      return await this.apiKeyService.findKeyByOwner(req.user.userId);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Error: Failed to retrieve API keys`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('api-key')
  async createApiKey(@Request() req: JwtAuthenticatedRequest) {
    try {
      const user = await this.usersService.findOne(req.user.userId);
      if (!user) {
        throw new HttpException(`Error: No user found`, HttpStatus.NOT_FOUND);
      }
      return await this.apiKeyService.createKey({
        userId: user.id,
        organizationId: user.organizationId,
      });
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Error: Failed to create API key`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete('api-key/:id')
  async deleteApiKey(
    @Param('id') id: string,
    @Request() req: JwtAuthenticatedRequest,
  ) {
    try {
      const user = await this.usersService.findOne(req.user.userId);
      if (!user) {
        throw new HttpException(`Error: No user found`, HttpStatus.NOT_FOUND);
      }
      return await this.apiKeyService.deleteKey(
        id,
        user.id,
        user.organizationId,
      );
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        `Error: Failed to delete API key`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

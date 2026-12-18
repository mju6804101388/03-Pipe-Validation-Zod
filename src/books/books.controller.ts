import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BooksService } from './books.service.js';
import {
  CreateBookSchema,
  QueryBooksSchema,
  SearchBooksSchema,
  UpdateBookSchema,
  type CreateBookInput,
  type QueryBooksInput,
  type SearchBooksInput,
  type UpdateBookInput,
} from './schemas/books.schema.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(@Query(new ZodValidationPipe(QueryBooksSchema)) query: QueryBooksInput) {
    return this.booksService.findAll(query.category, query.page, query.limit);
  }

  @Get('search')
  search(@Query(new ZodValidationPipe(SearchBooksSchema)) query: SearchBooksInput) {
    return { data: this.booksService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body(new ZodValidationPipe(CreateBookSchema)) body: CreateBookInput) {
    return this.booksService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookSchema)) body: UpdateBookInput,
  ) {
    return this.booksService.update(id, body);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }
}

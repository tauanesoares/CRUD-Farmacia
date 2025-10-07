import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';


@Module({
    imports: [TypeOrmModule.forFeature([Categoria]), CategoriaModule],
    controllers: [PostagemController],
    providers: [PostagemService],
    exports: []
})
export class PostagemModule {}
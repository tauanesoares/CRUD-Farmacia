import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
    imports: [TypeOrmModule.forFeature([Cate]), TemaModule],
    controllers: [PostagemController],
    providers: [PostagemService],
    exports: []
})
export class PostagemModule {}
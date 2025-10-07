import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Categoria>
    ) {}

    async findAll(): Promise<Categoria[]> {
        return await this.produtoRepository.find({});
    }

    async findById(id: number): Promise<Categoria> {
        const categoria = await this.produtoRepository.findOne({
            where: { id }
        });
        if (!categoria) {
            throw new HttpException('Categoria não enconstrada!', HttpStatus.NOT_FOUND);
        }
        return categoria;
    }


    async findAllByTitulo(titulo: string): Promise<Categoria[]> {
        return await this.produtoRepository.find({
            where: {
                titulo: ILike(`%${titulo}%`)
            },
        });
    }

    async create(categoria: Categoria): Promise<Categoria> {
        return await this.produtoRepository.save(categoria);
    }

    async update(categoria: Categoria): Promise<Categoria> {
        await this.findById(categoria.id); 
        return await this.produtoRepository.save(categoria);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);
        return await this.produtoRepository.delete(id)
    }

}
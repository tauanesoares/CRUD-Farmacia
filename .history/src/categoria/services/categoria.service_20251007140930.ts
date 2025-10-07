import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>,
        private categoriaService: CategoriaService
    ) {}

    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find({});
    }

    async findById(id: number): Promise<Categoria> {
        const categoria = await this.categoriaRepository.findOne();

        if (!categoria) {
            throw new HttpException('Categoria não enconstrada!', HttpStatus.NOT_FOUND);
        }
        return categoria;
    }


    async findAllByTitulo(titulo: string): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            where: {
                titulo: ILike(`%${titulo}%`)
            },
            relations:{
                tema: true
            }
        });
    }

    async create(categoria: Categoria): Promise<Categoria> {
        await this.categoriaService.findById(categoria.tema.id);
        return await this.categoriaRepository.save(categoria);
    }

    async update(categoria: Categoria): Promise<Categoria> {
        await this.findById(categoria.id);
        await this.categoriaService.findById(categoria.tema.id);  
        return await this.categoriaRepository.save(categoria);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);
        return await this.categoriaRepository.delete(id)
    }

}
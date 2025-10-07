import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private postagemRepository: Repository<Categoria>,
        private categoriaService: CategoriaService
    ) {}

    async findAll(): Promise<Postagem[]> {
        return await this.categoriaRepository.find({
            relations:{
                tema: true
            }
        });
    }

    async findById(id: number): Promise<Postagem> {
        const postagem = await this.postagemRepository.findOne({
            where: { id },
            relations:{
                tema: true
            }
        });

        if (!postagem) {
            throw new HttpException('Postagem não enconstrada!', HttpStatus.NOT_FOUND);
        }
        return postagem;
    }


    async findAllByTitulo(titulo: string): Promise<Postagem[]> {
        return await this.postagemRepository.find({
            where: {
                titulo: ILike(`%${titulo}%`)
            },
            relations:{
                tema: true
            }
        });
    }

    async create(postagem: Postagem): Promise<Postagem> {
        await this.temaService.findById(postagem.tema.id);
        return await this.postagemRepository.save(postagem);
    }

    async update(postagem: Postagem): Promise<Postagem> {
        await this.findById(postagem.id);
        await this.temaService.findById(postagem.tema.id);  
        return await this.postagemRepository.save(postagem);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);
        return await this.postagemRepository.delete(id)
    }

}
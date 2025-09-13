import { Request, Response } from 'express';
import {
  ListProductOutputDto,
  ListProductUseCase,
} from '../../../../../usecases/list-product/list-product-usecase';
import { HttpMethod, Route } from '../routes';

export type ListProductResponseDto = {
  products: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
};

export class ListProductRoute implements Route {
  private constructor(
    private readonly path: string,
    private readonly method: HttpMethod,
    private readonly listProductService: ListProductUseCase
  ) {}

  public static create(listProductService: ListProductUseCase) {
    return new ListProductRoute(
      '/products',
      HttpMethod.GET,
      listProductService
    );
  }

  public getHandler(): (request: Request, response: Response) => Promise<void> {
    return async (request: Request, response: Response): Promise<void> => {
      const output = await this.listProductService.execute();

      const responseBody = this.present(output);

      response.status(200).json(responseBody);
    };
  }

  public getPath(): string {
    return this.path;
  }

  public getMethod(): HttpMethod {
    return this.method;
  }

  private present(input: ListProductOutputDto): ListProductResponseDto {
    const response: ListProductResponseDto = {
      products: input.products.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      })),
    };

    return response;
  }
}

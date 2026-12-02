import type { Produto, ResultadoOperacao } from "./types";

const produtos: Produto[] = [];

function cadastrarProduto(novoProduto: Produto): ResultadoOperacao<Produto> {
  const idLimpo = novoProduto.id.trim();
  const nomeLimpo = novoProduto.nome.trim();
  const categoriaLimpa = novoProduto.categoria.trim();

  if (!idLimpo) {
    return {
      sucesso: false,
      mensagem: "O identificador do produto é obrigatório.",
    };
  }

  if (!nomeLimpo) {
    return {
      sucesso: false,
      mensagem: "O nome do produto não pode estar vazio.",
    };
  }

  if (!categoriaLimpa) {
    return {
      sucesso: false,
      mensagem: "A categoria do produto é obrigatória.",
    };
  }

  if (novoProduto.preco <= 0) {
    return {
      sucesso: false,
      mensagem: "O preço do produto deve ser maior que zero.",
    };
  }

  if (novoProduto.estoque < 0) {
    return {
      sucesso: false,
      mensagem: "O estoque do produto não pode ser negativo.",
    };
  }

  const jaExiste = produtos.some((item) => item.id === idLimpo);
  if (jaExiste) {
    return {
      sucesso: false,
      mensagem: `Já existe um produto cadastrado com o identificador '${idLimpo}'.`,
    };
  }

  const produtoFormatado: Produto = {
    id: idLimpo,
    nome: nomeLimpo,
    categoria: categoriaLimpa,
    preco: novoProduto.preco,
    estoque: novoProduto.estoque,
  };

  produtos.push(produtoFormatado);

  return {
    sucesso: true,
    mensagem: `Produto '${produtoFormatado.nome}' cadastrado com sucesso.`,
    dados: produtoFormatado,
  };
}

function listarProdutos(): Produto[] {
  return [...produtos];
}

function buscarProdutoPorId(id: string): Produto | undefined {
  return produtos.find((item) => item.id === id);
}

function buscarProdutosPorNome(termo: string): Produto[] {
  const termoNormalizado = termo.trim().toLowerCase();
  if (!termoNormalizado) {
    return [];
  }
  return produtos.filter((item) =>
    item.nome.toLowerCase().includes(termoNormalizado)
  );
}

function filtrarProdutosPorCategoria(categoria: string): Produto[] {
  const categoriaNormalizada = categoria.trim().toLowerCase();
  return produtos.filter(
    (item) => item.categoria.toLowerCase() === categoriaNormalizada
  );
}

interface DadosAtualizacaoProduto {
  nome?: string;
  categoria?: string;
  preco?: number;
  estoque?: number;
}

function atualizarProduto(
  id: string,
  dados: DadosAtualizacaoProduto
): ResultadoOperacao<Produto> {
  const produto = produtos.find((item) => item.id === id);
  if (!produto) {
    return {
      sucesso: false,
      mensagem: `Produto com identificador '${id}' não encontrado.`,
    };
  }

  if (dados.nome !== undefined) {
    const nomeLimpo = dados.nome.trim();
    if (!nomeLimpo) {
      return {
        sucesso: false,
        mensagem: "O nome do produto não pode estar vazio.",
      };
    }
    produto.nome = nomeLimpo;
  }

  if (dados.categoria !== undefined) {
    const categoriaLimpa = dados.categoria.trim();
    if (!categoriaLimpa) {
      return {
        sucesso: false,
        mensagem: "A categoria do produto não pode estar vazia.",
      };
    }
    produto.categoria = categoriaLimpa;
  }

  if (dados.preco !== undefined) {
    if (dados.preco <= 0) {
      return {
        sucesso: false,
        mensagem: "O preço do produto deve ser maior que zero.",
      };
    }
    produto.preco = dados.preco;
  }

  if (dados.estoque !== undefined) {
    if (dados.estoque < 0) {
      return {
        sucesso: false,
        mensagem: "O estoque do produto não pode ser negativo.",
      };
    }
    produto.estoque = dados.estoque;
  }

  return {
    sucesso: true,
    mensagem: `Produto '${produto.nome}' atualizado com sucesso.`,
    dados: produto,
  };
}

function removerProduto(id: string): ResultadoOperacao<Produto> {
  const indice = produtos.findIndex((item) => item.id === id);
  if (indice === -1) {
    return {
      sucesso: false,
      mensagem: `Produto com identificador '${id}' não encontrado para remoção.`,
    };
  }

  const produtoRemovido = produtos[indice]!;
  produtos.splice(indice, 1);

  return {
    sucesso: true,
    mensagem: `Produto '${produtoRemovido.nome}' removido com sucesso.`,
    dados: produtoRemovido,
  };
}

export type { DadosAtualizacaoProduto };
export {
  cadastrarProduto,
  listarProdutos,
  buscarProdutoPorId,
  buscarProdutosPorNome,
  filtrarProdutosPorCategoria,
  atualizarProduto,
  removerProduto,
};
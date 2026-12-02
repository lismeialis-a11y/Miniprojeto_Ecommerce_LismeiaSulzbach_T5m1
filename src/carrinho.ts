import type {
  ItemCarrinho,
  ItemCarrinhoDetalhado,
  ResumoCarrinho,
  ResultadoOperacao,
} from "./types";
import { buscarProdutoPorId } from "./produtos";

const carrinho: ItemCarrinho[] = [];

function adicionarAoCarrinho(
  produtoId: string,
  quantidade: number
): ResultadoOperacao<ItemCarrinho> {
  if (quantidade <= 0 || !Number.isInteger(quantidade)) {
    return {
      sucesso: false,
      mensagem: "A quantidade deve ser um número inteiro maior que zero.",
    };
  }

  const produto = buscarProdutoPorId(produtoId);
  if (!produto) {
    return {
      sucesso: false,
      mensagem: `Produto com identificador '${produtoId}' não encontrado.`,
    };
  }

  const itemExistente = carrinho.find((item) => item.produtoId === produtoId);
  const quantidadeTotal =
    (itemExistente ? itemExistente.quantidade : 0) + quantidade;

  if (quantidadeTotal > produto.estoque) {
    return {
      sucesso: false,
      mensagem: `Estoque insuficiente para '${produto.nome}'. Disponível: ${produto.estoque}.`,
    };
  }

  if (itemExistente) {
    itemExistente.quantidade = quantidadeTotal;
    return {
      sucesso: true,
      mensagem: `Quantidade de '${produto.nome}' atualizada para ${itemExistente.quantidade} no carrinho.`,
      dados: itemExistente,
    };
  }

  const novoItem: ItemCarrinho = {
    produtoId: produto.id,
    quantidade,
  };

  carrinho.push(novoItem);

  return {
    sucesso: true,
    mensagem: `'${produto.nome}' adicionado ao carrinho (${quantidade}x).`,
    dados: novoItem,
  };
}

function listarCarrinho(): ItemCarrinho[] {
  return [...carrinho];
}

function atualizarQuantidadeCarrinho(
  produtoId: string,
  novaQuantidade: number
): ResultadoOperacao<ItemCarrinho> {
  const indice = carrinho.findIndex((item) => item.produtoId === produtoId);
  if (indice === -1) {
    return {
      sucesso: false,
      mensagem: "Item não encontrado no carrinho.",
    };
  }

  if (novaQuantidade <= 0) {
    const removido = carrinho[indice]!;
    carrinho.splice(indice, 1);
    const produtoRemovido = buscarProdutoPorId(removido.produtoId);
    const nomeExibicao = produtoRemovido
      ? produtoRemovido.nome
      : removido.produtoId;
    return {
      sucesso: true,
      mensagem: `'${nomeExibicao}' removido do carrinho.`,
      dados: removido,
    };
  }

  if (!Number.isInteger(novaQuantidade)) {
    return {
      sucesso: false,
      mensagem: "A quantidade deve ser um número inteiro.",
    };
  }

  const produto = buscarProdutoPorId(produtoId);
  if (!produto) {
    return {
      sucesso: false,
      mensagem: `Produto '${produtoId}' não existe mais no catálogo.`,
    };
  }

  if (novaQuantidade > produto.estoque) {
    return {
      sucesso: false,
      mensagem: `Estoque insuficiente para '${produto.nome}'. Disponível: ${produto.estoque}.`,
    };
  }

  const item = carrinho[indice]!;
  item.quantidade = novaQuantidade;

  return {
    sucesso: true,
    mensagem: `Quantidade de '${produto.nome}' atualizada para ${novaQuantidade}.`,
    dados: item,
  };
}

function removerDoCarrinho(produtoId: string): ResultadoOperacao<ItemCarrinho> {
  const indice = carrinho.findIndex((item) => item.produtoId === produtoId);
  if (indice === -1) {
    return {
      sucesso: false,
      mensagem: "Item não encontrado no carrinho para remoção.",
    };
  }

  const removido = carrinho[indice]!;
  carrinho.splice(indice, 1);
  const produtoRemovido = buscarProdutoPorId(removido.produtoId);
  const nomeExibicao = produtoRemovido
    ? produtoRemovido.nome
    : removido.produtoId;

  return {
    sucesso: true,
    mensagem: `'${nomeExibicao}' removido do carrinho.`,
    dados: removido,
  };
}

function calcularTotalCarrinho(): number {
  return carrinho.reduce((total, item) => {
    const produto = buscarProdutoPorId(item.produtoId);
    const precoUnitario = produto ? produto.preco : 0;
    return total + precoUnitario * item.quantidade;
  }, 0);
}

function obterResumoCarrinho(): ResumoCarrinho {
  const itens: ItemCarrinhoDetalhado[] = carrinho.map((item) => {
    const produto = buscarProdutoPorId(item.produtoId);
    const nomeProduto = produto ? produto.nome : item.produtoId;
    const precoUnitario = produto ? produto.preco : 0;
    const subtotal = precoUnitario * item.quantidade;

    return {
      produtoId: item.produtoId,
      nomeProduto,
      precoUnitario,
      quantidade: item.quantidade,
      subtotal,
    };
  });

  const total = itens.reduce((soma, item) => soma + item.subtotal, 0);

  return { itens, total };
}

function limparCarrinho(): void {
  carrinho.length = 0;
}

export {
  adicionarAoCarrinho,
  listarCarrinho,
  atualizarQuantidadeCarrinho,
  removerDoCarrinho,
  calcularTotalCarrinho,
  obterResumoCarrinho,
  limparCarrinho,
};
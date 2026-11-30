'use client';
import { useState } from 'react';
import { usePadaria } from '@/context/PadariaContext';
import { ListaProdutos } from '@/components/admin/lists/ListaProdutos';
import { CadastroProduto } from '@/components/admin/forms/CadastroProduto';
import { Modal } from '@/components/ui/Modal';

export default function ProdutosPage() {
  const { produtos, categorias, receitas, salvarProduto, alternarStatusProduto, excluirProduto } = usePadaria();
  const [editando, setEditando] = useState(null);
  const [cadastrando, setCadastrando] = useState(false);
  const fechar = () => { setCadastrando(false); setEditando(null); };

  return (
    <>
      <ListaProdutos
        produtos={produtos}
        categorias={categorias}
        receitas={receitas}
        onNovo={() => { setEditando(null); setCadastrando(true); }}
        onEditar={(p) => { setEditando(p); setCadastrando(false); }}
        onToggle={alternarStatusProduto}
        onExcluir={excluirProduto}
      />
      {(cadastrando || editando !== null) && (
        <Modal
          title={editando ? 'Editar Produto' : 'Cadastro de Produto'}
          subtitle={editando ? 'Atualize as informações do produto no catálogo' : 'Adicione um produto ao catálogo de vendas da padaria'}
          width={820}
          onClose={fechar}
        >
          <CadastroProduto
            editando={editando}
            categorias={categorias}
            receitas={receitas}
            onSalvar={async (p) => { await salvarProduto(p); fechar(); }}
            onCancelar={fechar}
          />
        </Modal>
      )}
    </>
  );
}

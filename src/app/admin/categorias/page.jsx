'use client';
import { useState } from 'react';
import { usePadaria } from '@/context/PadariaContext';
import { ListaCategorias } from '@/components/admin/lists/ListaCategorias';
import { CadastroCategoria } from '@/components/admin/forms/CadastroCategoria';
import { Modal } from '@/components/ui/Modal';

export default function CategoriasPage() {
  const { categorias, salvarCat, excluirCat } = usePadaria();
  const [editando, setEditando] = useState(null);
  const [cadastrando, setCadastrando] = useState(false);
  const fechar = () => { setCadastrando(false); setEditando(null); };

  return (
    <>
      <ListaCategorias
        categorias={categorias}
        onNova={() => { setEditando(null); setCadastrando(true); }}
        onEditar={(c) => { setEditando(c); setCadastrando(false); }}
        onExcluir={excluirCat}
      />
      {(cadastrando || editando !== null) && (
        <Modal
          title={editando ? 'Editar Categoria' : 'Cadastro de Categoria'}
          subtitle={editando ? 'Atualize os dados da categoria' : 'Organize os produtos por categorias para o cardápio'}
          width={820}
          onClose={fechar}
        >
          <CadastroCategoria
            editando={editando}
            onSalvar={(c) => { salvarCat(c); fechar(); }}
            onCancelar={fechar}
          />
        </Modal>
      )}
    </>
  );
}

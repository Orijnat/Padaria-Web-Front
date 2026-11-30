'use client';
import { useState } from 'react';
import { usePadaria } from '@/context/PadariaContext';
import { ListaInsumos } from '@/components/admin/lists/ListaInsumos';
import { CadastroInsumo } from '@/components/admin/forms/CadastroInsumo';
import { Modal } from '@/components/ui/Modal';

export default function InsumosPage() {
  const { insumos, categorias, salvarInsumo, excluirInsumo } = usePadaria();
  const [editando, setEditando] = useState(null);
  const [cadastrando, setCadastrando] = useState(false);
  const fechar = () => { setCadastrando(false); setEditando(null); };

  return (
    <>
      <ListaInsumos
        insumos={insumos}
        categorias={categorias}
        onNovo={() => { setEditando(null); setCadastrando(true); }}
        onEditar={(i) => { setEditando(i); setCadastrando(false); }}
        onExcluir={excluirInsumo}
      />
      {(cadastrando || editando !== null) && (
        <Modal
          title={editando ? 'Editar Insumo' : 'Cadastro de Insumo'}
          subtitle={editando ? 'Atualize os dados da matéria-prima' : 'Registre uma nova matéria-prima no estoque'}
          width={820}
          onClose={fechar}
        >
          <CadastroInsumo
            editando={editando}
            onSalvar={async (i) => { await salvarInsumo(i); fechar(); }}
            onCancelar={fechar}
          />
        </Modal>
      )}
    </>
  );
}

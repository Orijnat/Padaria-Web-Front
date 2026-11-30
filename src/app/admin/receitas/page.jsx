'use client';
import { useState } from 'react';
import { usePadaria } from '@/context/PadariaContext';
import { ListaReceitas } from '@/components/admin/lists/ListaReceitas';
import { CadastroReceita } from '@/components/admin/forms/CadastroReceita';
import { Modal } from '@/components/ui/Modal';

export default function ReceitasPage() {
  const { receitas, insumos, categorias, salvarReceita, excluirReceita } = usePadaria();
  const [editando, setEditando] = useState(null);
  const [cadastrando, setCadastrando] = useState(false);
  const fechar = () => { setCadastrando(false); setEditando(null); };

  return (
    <>
      <ListaReceitas
        receitas={receitas}
        insumos={insumos}
        categorias={categorias}
        onNova={() => { setEditando(null); setCadastrando(true); }}
        onEditar={(r) => { setEditando(r); setCadastrando(false); }}
        onExcluir={excluirReceita}
      />
      {(cadastrando || editando !== null) && (
        <Modal
          title={editando ? 'Editar Receita' : 'Cadastro de Receita'}
          subtitle={editando ? 'Atualize a formulação da receita artesanal' : 'Registre uma nova formulação ou receita artesanal'}
          width={820}
          onClose={fechar}
        >
          <CadastroReceita
            editando={editando}
            insumos={insumos}
            categorias={categorias}
            onSalvar={(r) => { salvarReceita(r); fechar(); }}
            onCancelar={fechar}
          />
        </Modal>
      )}
    </>
  );
}

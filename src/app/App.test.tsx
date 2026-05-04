import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as pdfService from '../shared/services/pdf.service'
import { THEME_STORAGE_KEY } from '../shared/theme'
import { App } from './App'

const validPersonal = {
  nome: 'Maria Silva',
  dataNascimento: '15/03/1990',
  cpf: '390.533.447-05',
  telefone: '(11) 98888-7777',
  email: 'maria@example.com',
}

const validProfessional = {
  empresa: 'Verity',
  profissao: 'Desenvolvedor Front-End',
  salario: 'R$ 5.000,00',
  tempoEmpresa: '2 anos',
}

afterEach(() => {
  localStorage.removeItem(THEME_STORAGE_KEY)
  document.documentElement.classList.remove('dark')
})

describe('App', () => {
  it('renderiza e inicia em Dados Pessoais', () => {
    render(<App />)
    expect(screen.getByText('Cadastro Multi-Etapas')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dados Pessoais' })).toBeInTheDocument()
  })

  it('não avança com dados pessoais inválidos', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(screen.getByRole('heading', { name: 'Dados Pessoais' })).toBeInTheDocument()
    expect(await screen.findByText('Informe seu nome completo')).toBeInTheDocument()
  })

  it('avança para endereço quando dados pessoais válidos', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillPersonal(user)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(
      await screen.findByRole('heading', { name: 'Informações Residenciais' }),
    ).toBeInTheDocument()
  })

  it('Enter avança para a próxima etapa quando os dados da etapa são válidos', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillPersonal(user)
    await user.keyboard('{Enter}')
    expect(
      await screen.findByRole('heading', { name: 'Informações Residenciais' }),
    ).toBeInTheDocument()
  })

  it('preenche endereço após CEP válido (MSW)', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillPersonal(user)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    const cep = screen.getByLabelText('CEP')
    await user.type(cep, '01001000')
    expect(await screen.findByDisplayValue('Praça da Sé')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Sé')).toBeInTheDocument()
    expect(screen.getByDisplayValue('São Paulo')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Estado' })).toHaveValue('SP')
  })

  it('exibe erro amigável para CEP inexistente', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillPersonal(user)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    const cep = screen.getByLabelText('CEP')
    await user.type(cep, '99999999')
    expect(await screen.findByText('CEP não encontrado')).toBeInTheDocument()
  })

  it('carrega profissões e popula o select', async () => {
    const user = userEvent.setup()
    render(<App />)
    await fillPersonal(user)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    await fillAddress(user)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(
      await screen.findByRole('option', { name: 'Desenvolvedor Front-End' }),
    ).toBeInTheDocument()
  })

  it('não avança do profissional com campos inválidos', async () => {
    const user = userEvent.setup()
    render(<App />)
    await goToProfessional(user)
    await user.click(screen.getByRole('button', { name: 'Ver Resumo' }))
    expect(screen.getByRole('heading', { name: 'Informações Profissionais' })).toBeInTheDocument()
  })

  it('mantém dados ao voltar entre etapas', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('Nome Completo'), 'João Persistente')
    await user.type(screen.getByLabelText('Data de Nascimento'), validPersonal.dataNascimento)
    await user.type(screen.getByLabelText('CPF'), validPersonal.cpf)
    await user.type(screen.getByLabelText('Telefone'), validPersonal.telefone)
    await user.type(screen.getByLabelText('Email'), validPersonal.email)
    await user.click(screen.getByRole('button', { name: 'Próximo' }))
    await user.click(screen.getByRole('button', { name: 'Voltar' }))
    expect(screen.getByLabelText('Nome Completo')).toHaveValue('João Persistente')
  })

  it('mostra resumo e exporta PDF', async () => {
    const user = userEvent.setup()
    const spy = vi.spyOn(pdfService, 'exportRegistration').mockImplementation(() => {})
    render(<App />)
    await goToSummary(user)
    expect(screen.getByText('João Completo')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Exportar para PDF' }))
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('novo cadastro limpa e volta à primeira etapa', async () => {
    const user = userEvent.setup()
    render(<App />)
    await goToSummary(user)
    await user.click(screen.getByRole('button', { name: 'Novo Cadastro' }))
    expect(screen.getByRole('heading', { name: 'Dados Pessoais' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nome Completo')).toHaveValue('')
  })

  it('alterna dark mode e persiste em localStorage', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByRole('button', { name: /Mudar para tema escuro|Mudar para tema claro/i })
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })
})

async function fillPersonal(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Nome Completo'), validPersonal.nome)
  await user.type(screen.getByLabelText('Data de Nascimento'), validPersonal.dataNascimento)
  await user.type(screen.getByLabelText('CPF'), validPersonal.cpf)
  await user.type(screen.getByLabelText('Telefone'), validPersonal.telefone)
  await user.type(screen.getByLabelText('Email'), validPersonal.email)
}

async function fillAddress(user: ReturnType<typeof userEvent.setup>) {
  const cep = screen.getByLabelText('CEP')
  await user.type(cep, '01001000')
  await screen.findByDisplayValue('Praça da Sé')
}

async function goToProfessional(user: ReturnType<typeof userEvent.setup>) {
  await fillPersonal(user)
  await user.click(screen.getByRole('button', { name: 'Próximo' }))
  await fillAddress(user)
  await user.click(screen.getByRole('button', { name: 'Próximo' }))
}

async function goToSummary(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Nome Completo'), 'João Completo')
  await user.type(screen.getByLabelText('Data de Nascimento'), '10/05/1995')
  await user.type(screen.getByLabelText('CPF'), validPersonal.cpf)
  await user.type(screen.getByLabelText('Telefone'), '(21) 97777-6666')
  await user.type(screen.getByLabelText('Email'), 'joao@example.com')
  await user.click(screen.getByRole('button', { name: 'Próximo' }))
  const cep = screen.getByLabelText('CEP')
  await user.type(cep, '01001000')
  await screen.findByDisplayValue('Praça da Sé')
  await user.click(screen.getByRole('button', { name: 'Próximo' }))
  await screen.findByLabelText('Profissão')
  await user.type(screen.getByLabelText('Empresa'), validProfessional.empresa)
  const profSelect = await screen.findByRole('combobox', { name: 'Profissão' })
  expect(await screen.findByRole('option', { name: 'Desenvolvedor Front-End' })).toBeInTheDocument()
  await user.selectOptions(profSelect, validProfessional.profissao)
  await user.type(screen.getByLabelText('Salário'), validProfessional.salario)
  await user.type(screen.getByLabelText('Tempo de Empresa'), validProfessional.tempoEmpresa)
  await user.click(screen.getByRole('button', { name: 'Ver Resumo' }))
  await screen.findByRole('heading', { name: 'Resumo do Cadastro' })
}

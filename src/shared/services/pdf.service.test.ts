import { describe, expect, it, vi } from 'vitest'
import { jsPDF } from 'jspdf'
import * as pdf from './pdf.service'
import { registrationDefaultValues } from '../../features/registration/types/registration.types'

const fixture = {
  ...registrationDefaultValues,
  nome: 'João da Silva',
  dataNascimento: '01/01/1990',
  cpf: '390.533.447-05',
  telefone: '(11) 99999-8888',
  email: 'joao@example.com',
  cep: '01001-000',
  endereco: 'Praça da Sé',
  bairro: 'Sé',
  cidade: 'São Paulo',
  estado: 'SP',
  empresa: 'ACME',
  profissao: 'Desenvolvedor Front-End',
  salario: 'R$ 80,00',
  tempoEmpresa: '2 anos',
}

describe('pdf.service', () => {
  it('gera documento com seções principais', () => {
    const doc = pdf.buildRegistrationPdfDoc(fixture)
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(1)
  })

  it('saveRegistrationPdfDoc chama save com filename padrão', () => {
    const doc = pdf.buildRegistrationPdfDoc(fixture)
    const saveSpy = vi.spyOn(doc, 'save').mockImplementation(function (this: jsPDF) {
      return this
    })
    pdf.saveRegistrationPdfDoc(doc, 'cadastro.pdf')
    expect(saveSpy).toHaveBeenCalledWith('cadastro.pdf')
    saveSpy.mockRestore()
  })

  it('respeita filename customizado', () => {
    const doc = pdf.buildRegistrationPdfDoc(fixture)
    const saveSpy = vi.spyOn(doc, 'save').mockImplementation(function (this: jsPDF) {
      return this
    })
    pdf.saveRegistrationPdfDoc(doc, 'meu.pdf')
    expect(saveSpy).toHaveBeenCalledWith('meu.pdf')
    saveSpy.mockRestore()
  })

  it('omite tempo de empresa vazio sem quebrar', () => {
    const doc = pdf.buildRegistrationPdfDoc({ ...fixture, tempoEmpresa: '' })
    const saveSpy = vi.spyOn(doc, 'save').mockImplementation(function (this: jsPDF) {
      return this
    })
    expect(() => pdf.saveRegistrationPdfDoc(doc, 'cadastro.pdf')).not.toThrow()
    expect(saveSpy).toHaveBeenCalled()
    saveSpy.mockRestore()
  })

})

import autoTable from 'jspdf-autotable'
import { jsPDF } from 'jspdf'
import type { RegistrationFormValues } from '../../features/registration/types/registration.types'
import { formatCurrency, formatDateTimeBr, parseCurrency } from '../utils/currency'

type Row = [string, string]

function buildPersonalRows(data: RegistrationFormValues): Row[] {
  const rows: Row[] = [
    ['Nome Completo', data.nome],
    ['Data de Nascimento', data.dataNascimento],
    ['CPF', data.cpf],
    ['Telefone', data.telefone],
  ]
  if (data.email) {
    rows.push(['Email', data.email])
  }
  return rows
}

function buildAddressRows(data: RegistrationFormValues): Row[] {
  return [
    ['CEP', data.cep],
    ['Endereço', data.endereco],
    ['Bairro', data.bairro],
    ['Cidade', data.cidade],
    ['Estado', data.estado],
  ]
}

function buildProfessionalRows(data: RegistrationFormValues): Row[] {
  const rows: Row[] = [
    ['Empresa', data.empresa],
    ['Profissão', data.profissao],
    ['Salário', formatCurrency(parseCurrency(data.salario))],
  ]
  if (data.tempoEmpresa) {
    rows.push(['Tempo de Empresa', data.tempoEmpresa])
  }
  return rows
}

function section(doc: jsPDF, title: string, rows: Row[], startY: number): number {
  doc.setFontSize(13)
  doc.text(title, 14, startY)
  autoTable(doc, {
    startY: startY + 4,
    head: [['Campo', 'Valor']],
    body: rows,
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
    styles: { fontSize: 10, cellPadding: 3 },
    columnStyles: { 0: { cellWidth: 60, fontStyle: 'bold' } },
  })
  const lastY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY
  return (lastY ?? startY) + 12
}

export function buildRegistrationPdfDoc(data: RegistrationFormValues): jsPDF {
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text('Resumo do Cadastro', 14, 20)

  doc.setFontSize(10)
  doc.setTextColor(120)
  doc.text(`Exportado em ${formatDateTimeBr(new Date())}`, 14, 28)
  doc.setTextColor(0)

  let cursorY = 36
  cursorY = section(doc, 'Dados Pessoais', buildPersonalRows(data), cursorY)
  cursorY = section(doc, 'Informações Residenciais', buildAddressRows(data), cursorY)
  section(doc, 'Informações Profissionais', buildProfessionalRows(data), cursorY)

  return doc
}

export function saveRegistrationPdfDoc(doc: jsPDF, filename: string): void {
  doc.save(filename)
}

export function exportRegistration(data: RegistrationFormValues, filename = 'cadastro.pdf'): void {
  saveRegistrationPdfDoc(buildRegistrationPdfDoc(data), filename)
}

export function downloadRegistrationPdf(data: RegistrationFormValues): void {
  exportRegistration(data)
}

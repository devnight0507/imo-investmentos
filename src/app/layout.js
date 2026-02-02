import './globals.css'

export const metadata = {
  title: 'IMO Investimentos | Investimento Imobiliário Estratégico',
  description: 'A IMO Investimentos estrutura negócios imobiliários reais para investidores brasileiros. Invista em imóveis como negócio, com método, transparência e execução profissional.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}

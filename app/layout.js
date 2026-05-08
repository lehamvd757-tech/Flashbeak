export const metadata = {
  title: 'Электромонтаж — быстрый расчёт сметы',
  description: 'Быстрый расчёт сметы электромонтажных работ онлайн. Кухня, квартира, дом, офис, склад. Укажите площадь и точки — получите смету за 5 минут.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;500&family=Golos+Text:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

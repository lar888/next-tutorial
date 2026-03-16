import Image from 'next/image';

export const metadata = {
  title: 'About page | Next JS tutorial',
  description: 'Info about our company',
  keywords: 'business, next js, react',
};

const AboutPage = () => {
  return (
    <section className="content">
      <h2 className="section-title">About</h2>
      <p>
        Next.js — это мощный фреймворк поверх React, используемый ведущими
        компаниями для разработки производительных и масштабируемых приложений.
      </p>
      <Image
        src="/dodge-400-200.jpg"
        alt="Dodge"
        width="400"
        height="200"
        priority
      />
      <br />
      <br />
      <Image
        src="https://gornich.com.ua/img/gallery/6.jpg"
        alt="Img"
        width="288"
        height="216"
        priority
      />
    </section>
  );
};

export default AboutPage;

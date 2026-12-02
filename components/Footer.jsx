// Solo redirecciones externas. Cambia las URLs por las reales de tu universidad.
const redes = [['Facebook', 'https://facebook.com'], ['Instagram', 'https://instagram.com'], ['LinkedIn', 'https://linkedin.com']];
const universidad = [['Sitio de la Universidad', 'https://www.example.edu'], ['Biblioteca', 'https://www.example.edu/biblioteca'], ['Campus virtual', 'https://www.example.edu/campus']];

const Footer = () => {
  const links = (list) => list.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer">{n}</a>);

  return (
    <footer className="footer">
      <strong className="logo">BSS</strong> <span>Bolsa de tutorías entre estudiantes</span>
      <div className="links">{links(redes)}</div>
      <div className="links">{links(universidad)}</div>
    </footer>
  );
};

export default Footer;

export default function Projects() {
    const projetos = [
        {
              nome: "Landing Page Moderna",
                    descricao: "Projeto fictício para prática de desenvolvimento web",
                          link: "#"
                              },
                                  {
                                        nome: "Loja Virtual",
                                              descricao: "Projeto fictício de e-commerce",
                                                    link: "#"
                                                        },
                                                            {
                                                                  nome: "Rede Social",
                                                                        descricao: "Interface fictícia moderna",
                                                                              link: "#"
                                                                                  }
                                                                                    ];

                                                                                      return (
                                                                                          <section id="projetos" style={{ padding: "20px" }}>
                                                                                                <h2>Projetos</h2>

                                                                                                      {projetos.map((p, i) => (
                                                                                                              <div key={i} style={{ marginBottom: "15px", background: "#1b263b", padding: "10px" }}>
                                                                                                                        <h3>{p.nome}</h3>
                                                                                                                                  <p>{p.descricao}</p>
                                                                                                                                            <a href={p.link}>Ver projeto</a>
                                                                                                                                                    </div>
                                                                                                                                                          ))}
                                                                                                                                                              </section>
                                                                                                                                                                );
                                                                                                                                                                }
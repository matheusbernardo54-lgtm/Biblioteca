import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Search,
  Menu,
  Calendar,
  Users,
  MapPin,
  Mail,
  Phone,
  Info,
  Star,
  Bookmark,
  LibraryBig,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const BOOKS = [
  {
    id: 1,
    title: "Dom Casmurro",
    author: "Machado de Assis",
    year: 1899,
    genre: "Romance",
    available: true,
    rating: 4.8,
    cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    synopsis:
      "Clássico da literatura brasileira que narra as memórias de Bentinho e seu amor por Capitu, em um romance marcado por ciúmes e ambiguidade.",
  },
  {
    id: 2,
    title: "A Hora da Estrela",
    author: "Clarice Lispector",
    year: 1977,
    genre: "Ficção",
    available: false,
    rating: 4.6,
    cover: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=800&auto=format&fit=crop",
    synopsis:
      "A história de Macabéa, uma nordestina no Rio de Janeiro, contada com lirismo e profundidade existencial.",
  },
  {
    id: 3,
    title: "Memórias Póstumas de Brás Cubas",
    author: "Machado de Assis",
    year: 1881,
    genre: "Clássico",
    available: true,
    rating: 4.9,
    cover: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0ea?q=80&w=800&auto=format&fit=crop",
    synopsis:
      "Narrado por um defunto-autor, o livro ironiza a sociedade e explora a condição humana com humor ácido.",
  },
  {
    id: 4,
    title: "O Alienista",
    author: "Machado de Assis",
    year: 1882,
    genre: "Sátira",
    available: true,
    rating: 4.4,
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=800&auto=format&fit=crop",
    synopsis:
      "O médico Simon Bacamarte cria um hospício em Itaguaí e decide internar todos que julga doidos, causando caos na cidade.",
  },
  {
    id: 5,
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    year: 1943,
    genre: "Infantil",
    available: true,
    rating: 4.7,
    cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?q=80&w=800&auto=format&fit=crop",
    synopsis:
      "Um principezinho viaja por planetas e reflete sobre amizade, amor e sentido da vida.",
  },
  {
    id: 6,
    title: "Grande Sertão: Veredas",
    author: "João Guimarães Rosa",
    year: 1956,
    genre: "Romance",
    available: true,
    rating: 4.9,
    cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    synopsis:
      "A saga de Riobaldo entre jagunços no sertão mineiro, em linguagem rica e inovadora.",
  },
];

const EVENTS = [
  {
    id: 1,
    title: "Clube de Leitura – Clarice Lispector",
    date: "2025-09-10",
    place: "Sala Multiuso",
    description: "Discussão de 'A Hora da Estrela' e trocas de interpretações.",
  },
  {
    id: 2,
    title: "Contação de Histórias para Crianças",
    date: "2025-09-21",
    place: "Espaço Infantil",
    description: "Sessão lúdica com clássicos infantis.",
  },
];

function Header({ onNav }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LibraryBig className="w-6 h-6" />
          <span className="font-semibold">Biblioteca Municipal</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {[
            ["Início", "home"],
            ["Catálogo", "catalog"],
            ["Eventos", "events"],
            ["Sobre", "about"],
            ["Contato", "contact"],
          ].map(([label, id]) => (
            <button
              key={id}
              onClick={() => onNav(id)}
              className="hover:text-blue-600 transition"
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-2xl"><Menu className="w-5 h-5" /></Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Navegação</SheetTitle>
              </SheetHeader>
              <div className="mt-4 grid gap-2">
                {[
                  ["Início", "home"],
                  ["Catálogo", "catalog"],
                  ["Eventos", "events"],
                  ["Sobre", "about"],
                  ["Contato", "contact"],
                ].map(([label, id]) => (
                  <Button key={id} variant="ghost" onClick={() => onNav(id)}>
                    {label}
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Hero({ onExplore }) {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Um universo de <span className="text-blue-600">livros</span>, eventos e aprendizado.
          </h1>
          <p className="mt-4 text-muted-foreground">
            Explore nosso catálogo, participe dos clubes de leitura e aproveite os serviços da biblioteca.
          </p>
          <div className="mt-6 flex gap-3">
            <Button size="lg" onClick={onExplore}><Search className="w-4 h-4 mr-2" />Explorar Catálogo</Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" variant="outline"><Info className="w-4 h-4 mr-2" />Como funciona</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Como usar a biblioteca</DialogTitle>
                </DialogHeader>
                <ol className="list-decimal pl-6 space-y-2 text-sm">
                  <li>Pesquise títulos, autores ou gêneros pelo catálogo.</li>
                  <li>Reserve livros disponíveis com seu número de matrícula.</li>
                  <li>Retire no balcão em até 48 horas e devolva em 7 a 14 dias.</li>
                </ol>
              </DialogContent>
            </Dialog>
          </div>
          <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Users className="w-4 h-4" /> 8.500+ usuários</span>
            <span className="inline-flex items-center gap-2"><BookOpen className="w-4 h-4" /> 20k+ itens</span>
            <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4" /> Eventos semanais</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border">
            <img
              alt="Leitora na biblioteca"
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-2 rounded-2xl text-sm shadow">
              "Um livro é um sonho que você tem nas mãos."
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Catalog() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("todos");
  const [sortBy, setSortBy] = useState("relevancia");

  const books = useMemo(() => {
    let filtered = BOOKS.filter((b) => {
      const q = query.trim().toLowerCase();
      const matchesQ = !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      const matchesGenre = genre === "todos" || b.genre.toLowerCase() === genre;
      return matchesQ && matchesGenre;
    });

    if (sortBy === "titulo") filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === "autor") filtered.sort((a, b) => a.author.localeCompare(b.author));
    if (sortBy === "ano") filtered.sort((a, b) => b.year - a.year);
    if (sortBy === "avaliacao") filtered.sort((a, b) => b.rating - a.rating);

    return filtered;
  }, [query, genre, sortBy]);

  return (
    <section className="py-12" id="catalog">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div className="w-full md:w-auto flex-1">
            <Label htmlFor="search">Buscar no catálogo</Label>
            <div className="relative mt-1">
              <Input
                id="search"
                placeholder="Título, autor, palavra-chave..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div>
              <Label>Gênero</Label>
              <Select onValueChange={setGenre} value={genre}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  {[
                    ["todos", "Todos"],
                    ["romance", "Romance"],
                    ["ficção", "Ficção"],
                    ["clássico", "Clássico"],
                    ["sátira", "Sátira"],
                    ["infantil", "Infantil"],
                  ].map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Ordenar por</Label>
              <Select onValueChange={setSortBy} value={sortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevancia">Relevância</SelectItem>
                  <SelectItem value="titulo">Título (A–Z)</SelectItem>
                  <SelectItem value="autor">Autor (A–Z)</SelectItem>
                  <SelectItem value="ano">Ano (mais recente)</SelectItem>
                  <SelectItem value="avaliacao">Avaliação</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">
          {books.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
          {books.length === 0 && (
            <p className="text-muted-foreground">Nenhum resultado encontrado.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function BookCard({ book }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-2xl overflow-hidden">
        <CardHeader className="p-0">
          <div className="relative">
            <img src={book.cover} alt={book.title} className="w-full h-48 object-cover" />
            <div className="absolute top-2 left-2 flex gap-2">
              <Badge variant={book.available ? "default" : "secondary"}>
                {book.available ? "Disponível" : "Emprestado"}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="text-lg leading-snug">{book.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{book.author} • {book.year}</p>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4" /> {book.rating}
            </div>
          </div>
          <p className="text-sm mt-3 line-clamp-3">{book.synopsis}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between">
          <Badge variant="outline">{book.genre}</Badge>
          <ReserveDialog book={book} />
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function ReserveDialog({ book }) {
  const [name, setName] = useState("");
  const [reg, setReg] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function submit(e) {
    e.preventDefault();
    setConfirmed(true);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" disabled={!book.available}><Bookmark className="w-4 h-4 mr-2" /> Reservar</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reservar: {book.title}</DialogTitle>
        </DialogHeader>
        {!confirmed ? (
          <form className="grid gap-3" onSubmit={submit}>
            <div className="grid gap-2">
              <Label>Nome completo</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label>Nº de matrícula</Label>
              <Input value={reg} onChange={(e) => setReg(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label>Observações</Label>
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ex.: retirar na terça de manhã" />
            </div>
            <Button type="submit" className="mt-2">Confirmar reserva</Button>
          </form>
        ) : (
          <div className="space-y-2">
            <p className="font-medium">Reserva realizada!</p>
            <p className="text-sm text-muted-foreground">
              Guarde este comprovante: <span className="font-mono">{Math.random().toString(36).slice(2, 10).toUpperCase()}</span>
            </p>
            <p className="text-sm text-muted-foreground">Retire no balcão em até 48h com documento.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Events() {
  return (
    <section className="py-12 bg-muted/30" id="events">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-5 h-5" />
          <h2 className="text-2xl font-semibold">Próximos eventos</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {EVENTS.map((ev) => (
            <Card key={ev.id} className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-xl">{ev.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm flex flex-wrap gap-4">
                  <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(ev.date).toLocaleDateString()}</span>
                  <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" /> {ev.place}</span>
                </div>
                <p className="text-sm mt-3 text-muted-foreground">{ev.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-12" id="about">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-2xl font-semibold mb-3">Sobre a biblioteca</h2>
          <p className="text-muted-foreground">
            Nossa missão é promover o acesso à leitura, à cultura e à informação. Mantemos um acervo diverso,
            com obras de literatura, história, filosofia, ciências e muito mais, além de espaços para estudo e
            eventos de formação.
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>• Empréstimo domiciliar com prazos flexíveis</li>
            <li>• Espaço infantil e mediação de leitura</li>
            <li>• Acesso a periódicos e bases digitais</li>
          </ul>
        </div>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Horários & Endereço</CardTitle>
          </CardHeader>
          <CardContent className="text-sm grid gap-2">
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Seg–Sex: 8h–18h • Sáb: 9h–13h</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Rua das Letras, 123 – Centro</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> (24) 99999-0000</div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> contato@biblioteca.gov.br</div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });

  function submit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="py-12 bg-muted/30" id="contact">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-6">Fale conosco</h2>
        <Card className="rounded-2xl">
          <CardContent className="pt-6">
            {!sent ? (
              <form className="grid md:grid-cols-2 gap-4" onSubmit={submit}>
                <div className="grid gap-2">
                  <Label>Nome</Label>
                  <Input
                    value={form.nome}
                    onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label>E-mail</Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    required
                  />
                </div>
                <div className="grid gap-2 md:col-span-2">
                  <Label>Mensagem</Label>
                  <Textarea
                    rows={5}
                    value={form.mensagem}
                    onChange={(e) => setForm((f) => ({ ...f, mensagem: e.target.value }))}
                    required
                  />
                </div>
                <div className="md:col-span-2 flex justify-end">
                  <Button type="submit">Enviar mensagem</Button>
                </div>
              </form>
            ) : (
              <div className="text-sm">
                Obrigado pelo contato! Em breve retornaremos para <span className="font-medium">{form.email}</span>.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2"><LibraryBig className="w-4 h-4" /> Biblioteca Municipal</div>
        <div>© {new Date().getFullYear()} • Todos os direitos reservados</div>
        <div className="flex items-center gap-3">
          <a className="hover:text-foreground" href="#about">Sobre</a>
          <a className="hover:text-foreground" href="#catalog">Catálogo</a>
          <a className="hover:text-foreground" href="#contact">Contato</a>
        </div>
      </div>
    </footer>
  );
}

export default function BibliotecaSite() {
  const [tab, setTab] = useState("home");

  const handleNav = (id) => {
    setTab(id === "home" ? "home" : id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onNav={handleNav} />

      <main>
        <Hero onExplore={() => handleNav("catalog")} />

        <Tabs value={tab} onValueChange={setTab} className="max-w-6xl mx-auto px-4">
          <TabsList className="grid grid-cols-5 rounded-2xl my-6">
            <TabsTrigger value="home">Início</TabsTrigger>
            <TabsTrigger value="catalog">Catálogo</TabsTrigger>
            <TabsTrigger value="events">Eventos</TabsTrigger>
            <TabsTrigger value="about">Sobre</TabsTrigger>
            <TabsTrigger value="contact">Contato</TabsTrigger>
          </TabsList>
        </Tabs>

        <div id="catalog"><Catalog /></div>
        <div id="events"><Events /></div>
        <div id="about"><About /></div>
        <div id="contact"><Contact /></div>
      </main>

      <Footer />
    </div>
  );
}

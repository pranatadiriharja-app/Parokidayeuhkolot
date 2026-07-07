// Mock Fetch Interceptor for Client-Only/LocalStorage Execution
// This allows the entire app to run perfectly on Vercel as a static app with full interactive capabilities!

import { Announcement, AgendaParoki, DewanPastoral, Lingkungan, Dokumentasi, SacramentRegistration, Suggestion } from "../types";

// Seed Data
const initialAnnouncements: Announcement[] = [
  {
    id: "ann-1",
    text: "Pengumuman: Pelayanan Perubahan Data Administrasi Kependudukan & Catatan Sipil diadakan pada Sabtu, 14 Maret 2026 di Gereja.",
    type: "info",
    active: true,
    createdAt: "2026-07-07T03:25:21.760Z"
  }
];

const initialAgenda: AgendaParoki[] = [
  {
    id: "ag-1",
    title: "Pelaksanaan Pelayanan Perubahan Data Administrasi Kependudukan & Catatan Sipil",
    content: "Paroki Santo Fransiskus Xaverius Dayeuhkolot bekerja sama dengan Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil) Kabupaten Bandung akan menyelenggarakan pelayanan langsung administrasi kependudukan (KTP, KK, Akta Lahir, dll.) bagi jemaat gereja pada hari Sabtu, 14 Maret 2026 mulai pukul 09.00 WIB hingga selesai. Silakan membawa dokumen asli dan fotokopi berkas pendukung Anda ke aula gereja.",
    date: "2026-03-14",
    imageUrl: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=800&q=80",
    category: "pengumuman"
  },
  {
    id: "ag-2",
    title: "Pendaftaran Bina Iman Anak (BIA) & Bina Iman Remaja (BIR) Tahun Ajaran Baru",
    content: "Telah dibuka pendaftaran bagi anak-anak dan remaja Paroki Dayeuhkolot untuk bergabung dengan komunitas Bina Iman Anak (BIA) dan Bina Iman Remaja (BIR). Kegiatan pembinaan iman ini diadakan setiap hari Minggu setelah perayaan Ekaristi pagi. Orang tua diharapkan segera mendaftarkan putra-putrinya melalui e-formulir atau langsung ke koordinator BIA/BIR di pendopo gereja.",
    date: "2026-07-12",
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    category: "agenda"
  },
  {
    id: "ag-3",
    title: "Kerja Bakti Sosial Lingkungan dan Kebersihan Area Kompleks Gereja",
    content: "Dalam rangka menyambut pesta pelindung Paroki Santo Fransiskus Xaverius, Dewan Pastoral Paroki mengundang perwakilan umat dari seluruh Lingkungan untuk berpartisipasi dalam kegiatan kerja bakti kebersihan dan penghijauan area gereja. Harap membawa peralatan kebersihan masing-masing. Kegiatan dimulai pukul 08.00 WIB.",
    date: "2026-07-19",
    imageUrl: "https://images.unsplash.com/photo-1559027615-cd4451a9962f?auto=format&fit=crop&w=800&q=80",
    category: "berita"
  },
  {
    id: "ag-4",
    title: "Katekese Pastor: Memaknai Hidup Ekaristis dalam Keluarga Katolik",
    content: "Saudara-saudari terkasih, hidup berkeluarga adalah altar persembahan harian kita. Di dalam rumah tangga kita belajar memecah-mecah ego kita, seperti Kristus yang memecah Tubuh-Nya bagi kita. Hidup Ekaristis berarti kita siap menjadi berkat yang dipecah dan dibagikan bagi sesama anggota keluarga kita sehari-hari, melalui kesabaran, kerendahan hati, dan pengampunan tulus.",
    date: "2026-07-01",
    imageUrl: "https://images.unsplash.com/photo-1438211317305-6a2410a644b8?auto=format&fit=crop&w=800&q=80",
    category: "katekese"
  }
];

const initialDpp: DewanPastoral[] = [
  {
    id: "dpp-1",
    role: "Pastor / Romo Paroki",
    category: "pimpinan",
    name: "RD. Stefanus Tanto Agustiana",
    imageUrl: "/pastor_stefanus_1783397946213.jpg"
  },
  {
    id: "dpp-2",
    role: "Pastor / Romo Vikaris",
    category: "pimpinan",
    name: "RD. Antonius Jonmedi Tarigan",
    imageUrl: "/pastor_antonius_1783397963388.jpg"
  },
  {
    id: "dpp-3",
    role: "WAKIL KETUA DPP 1",
    category: "wakil",
    name: "Drs. Ignasius Budi Prasetyo",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-4",
    role: "WAKIL KETUA DPP 2",
    category: "wakil",
    name: "Maria Clara Sutjiati",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-5",
    role: "SEKRETARIS 1",
    category: "sekretaris",
    name: "Yohanes Herryanto",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-6",
    role: "SEKRETARIS 2",
    category: "sekretaris",
    name: "Anastasia Maria",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-7",
    role: "BENDAHARA 1",
    category: "bendahara",
    name: "Elizabeth Setiawati",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-8",
    role: "Ketua Bidang Liturgi",
    category: "seksi",
    name: "Hendrikus Suwandi",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-9",
    role: "Ketua Bidang Persaudaraan",
    category: "seksi",
    name: "Bernadetta Tri Utami",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-10",
    role: "Ketua Bidang Keluarga",
    category: "seksi",
    name: "Andreas Wijaya & Maria Natalia",
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-11",
    role: "Ketua Bidang Pelayanan",
    category: "seksi",
    name: "Agustinus Bambang",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "dpp-12",
    role: "Ketua Bidang Umum",
    category: "seksi",
    name: "Yoseph Setiawan",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
  }
];

const initialLingkungan: Lingkungan[] = [
  {
    id: "l-1",
    name: "Lingkungan Santo Fransiskus Asisi",
    leader: "Yulius Sukardi",
    phone: "081234567890",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "l-2",
    name: "Lingkungan Santa Maria Regina",
    leader: "Robertus Triadi",
    phone: "081398765432",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "l-3",
    name: "Lingkungan Santo Yohanes Pembaptis",
    leader: "Fransiska Endah",
    phone: "085711223344",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "l-4",
    name: "Lingkungan Santo Petrus",
    leader: "Albertus Sugiarto",
    phone: "082144556677",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "l-5",
    name: "Lingkungan Santa Teresa",
    leader: "Agnes Widya",
    phone: "081933445566",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "l-6",
    name: "Lingkungan Santo Yosef",
    leader: "Benediktus Hartono",
    phone: "081122334455",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

const initialDokumentasi: Dokumentasi[] = [
  {
    id: "doc-1",
    title: "Minggu Paskah Pkl. 10.00 (05.04.2026)",
    date: "05.04.2026",
    googlePhotosUrl: "https://photos.app.goo.gl/mnX83sEbG9pJvrfa9",
    imageUrl: "https://images.unsplash.com/photo-1548625361-155deee22154?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "doc-2",
    title: "Sabtu Suci Pkl. 19.00 (04.04.2026)",
    date: "04.04.2026",
    googlePhotosUrl: "https://photos.app.goo.gl/pUoGvTTvWAwTqEYP6",
    imageUrl: "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&w=400&q=80"
  }
];

// LocalStorage key mappings
const KEYS = {
  ANNOUNCEMENTS: "sfxd_announcements",
  AGENDA: "sfxd_agenda",
  DPP: "sfxd_dpp",
  LINGKUNGAN: "sfxd_lingkungan",
  DOKUMENTASI: "sfxd_dokumentasi",
  SACRAMENTS: "sfxd_sacraments",
  SUGGESTIONS: "sfxd_suggestions"
};

// Helper: Ensure LocalStorage is initialized
function initStorage() {
  if (!localStorage.getItem(KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(initialAnnouncements));
  }
  if (!localStorage.getItem(KEYS.AGENDA)) {
    localStorage.setItem(KEYS.AGENDA, JSON.stringify(initialAgenda));
  }
  if (!localStorage.getItem(KEYS.DPP)) {
    localStorage.setItem(KEYS.DPP, JSON.stringify(initialDpp));
  }
  if (!localStorage.getItem(KEYS.LINGKUNGAN)) {
    localStorage.setItem(KEYS.LINGKUNGAN, JSON.stringify(initialLingkungan));
  }
  if (!localStorage.getItem(KEYS.DOKUMENTASI)) {
    localStorage.setItem(KEYS.DOKUMENTASI, JSON.stringify(initialDokumentasi));
  }
  if (!localStorage.getItem(KEYS.SACRAMENTS)) {
    localStorage.setItem(KEYS.SACRAMENTS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.SUGGESTIONS)) {
    localStorage.setItem(KEYS.SUGGESTIONS, JSON.stringify([]));
  }
}

// Map any path containing /src/assets/images/ to / for simple compatibility with Vite public static folder
function sanitizeItemPaths(item: any): any {
  if (!item || typeof item !== "object") return item;
  const copy = { ...item };
  for (const k in copy) {
    if (typeof copy[k] === "string" && copy[k].includes("/src/assets/images/")) {
      copy[k] = copy[k].replace("/src/assets/images/", "/");
    }
  }
  return copy;
}

function sanitizeArrayPaths(arr: any[]): any[] {
  return arr.map(sanitizeItemPaths);
}

// Intercept window.fetch safely
export function setupMockFetch() {
  if (typeof window === "undefined") return;

  initStorage();

  const originalFetch = window.fetch;

  const mockFetchHandler = async function (input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    
    // Check if it's an API request
    if (!url.includes("/api/")) {
      return originalFetch(input, init);
    }

    const method = init?.method?.toUpperCase() || "GET";
    const bodyData = init?.body ? JSON.parse(init.body as string) : null;

    console.log(`[MockFetch] ${method} ${url}`, bodyData);

    try {
      // 1. Announcements
      if (url.endsWith("/api/announcements")) {
        const data = JSON.parse(localStorage.getItem(KEYS.ANNOUNCEMENTS) || "[]");
        return mockResponse(sanitizeArrayPaths(data));
      }
      if (url.endsWith("/api/admin/announcements") && method === "POST") {
        const data = JSON.parse(localStorage.getItem(KEYS.ANNOUNCEMENTS) || "[]");
        const newAnn: Announcement = {
          id: `ann-${Date.now()}`,
          text: bodyData.text,
          type: bodyData.type || "info",
          active: true,
          createdAt: new Date().toISOString()
        };
        // Deactivate others
        const updated = data.map((a: Announcement) => ({ ...a, active: false })).concat(newAnn);
        localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(updated));
        return mockResponse({ success: true, item: newAnn });
      }

      // 2. Agenda
      if (url.endsWith("/api/agenda")) {
        const data = JSON.parse(localStorage.getItem(KEYS.AGENDA) || "[]");
        return mockResponse(sanitizeArrayPaths(data));
      }
      if (url.endsWith("/api/admin/agenda")) {
        const data = JSON.parse(localStorage.getItem(KEYS.AGENDA) || "[]");
        if (method === "POST") {
          const newItem: AgendaParoki = {
            id: `ag-${Date.now()}`,
            title: bodyData.title,
            content: bodyData.content,
            date: bodyData.date,
            imageUrl: bodyData.imageUrl || "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=800&q=80",
            category: bodyData.category || "agenda"
          };
          data.push(newItem);
          localStorage.setItem(KEYS.AGENDA, JSON.stringify(data));
          return mockResponse({ success: true, item: newItem });
        }
      }
      if (url.includes("/api/admin/agenda/")) {
        const id = url.split("/").pop();
        let data = JSON.parse(localStorage.getItem(KEYS.AGENDA) || "[]");
        if (method === "PUT") {
          data = data.map((item: AgendaParoki) => item.id === id ? { ...item, ...bodyData } : item);
          localStorage.setItem(KEYS.AGENDA, JSON.stringify(data));
          return mockResponse({ success: true });
        }
        if (method === "DELETE") {
          data = data.filter((item: AgendaParoki) => item.id !== id);
          localStorage.setItem(KEYS.AGENDA, JSON.stringify(data));
          return mockResponse({ success: true });
        }
      }

      // 3. DPP
      if (url.endsWith("/api/dpp")) {
        const data = JSON.parse(localStorage.getItem(KEYS.DPP) || "[]");
        return mockResponse(sanitizeArrayPaths(data));
      }
      if (url.endsWith("/api/admin/dpp")) {
        const data = JSON.parse(localStorage.getItem(KEYS.DPP) || "[]");
        if (method === "POST") {
          const newItem: DewanPastoral = {
            id: `dpp-${Date.now()}`,
            name: bodyData.name,
            role: bodyData.role,
            category: bodyData.category,
            imageUrl: bodyData.imageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
          };
          data.push(newItem);
          localStorage.setItem(KEYS.DPP, JSON.stringify(data));
          return mockResponse({ success: true, item: newItem });
        }
      }
      if (url.includes("/api/admin/dpp/")) {
        const id = url.split("/").pop();
        let data = JSON.parse(localStorage.getItem(KEYS.DPP) || "[]");
        if (method === "PUT") {
          data = data.map((item: DewanPastoral) => item.id === id ? { ...item, ...bodyData } : item);
          localStorage.setItem(KEYS.DPP, JSON.stringify(data));
          return mockResponse({ success: true });
        }
        if (method === "DELETE") {
          data = data.filter((item: DewanPastoral) => item.id !== id);
          localStorage.setItem(KEYS.DPP, JSON.stringify(data));
          return mockResponse({ success: true });
        }
      }

      // 4. Lingkungan
      if (url.endsWith("/api/lingkungan")) {
        const data = JSON.parse(localStorage.getItem(KEYS.LINGKUNGAN) || "[]");
        return mockResponse(sanitizeArrayPaths(data));
      }
      if (url.includes("/api/admin/lingkungan/")) {
        const id = url.split("/").pop();
        let data = JSON.parse(localStorage.getItem(KEYS.LINGKUNGAN) || "[]");
        if (method === "PUT") {
          data = data.map((item: Lingkungan) => item.id === id ? { ...item, ...bodyData } : item);
          localStorage.setItem(KEYS.LINGKUNGAN, JSON.stringify(data));
          return mockResponse({ success: true });
        }
      }

      // 5. Dokumentasi
      if (url.endsWith("/api/dokumentasi")) {
        const data = JSON.parse(localStorage.getItem(KEYS.DOKUMENTASI) || "[]");
        return mockResponse(sanitizeArrayPaths(data));
      }
      if (url.endsWith("/api/admin/dokumentasi")) {
        const data = JSON.parse(localStorage.getItem(KEYS.DOKUMENTASI) || "[]");
        if (method === "POST") {
          const newItem: Dokumentasi = {
            id: `doc-${Date.now()}`,
            title: bodyData.title,
            date: bodyData.date,
            googlePhotosUrl: bodyData.googlePhotosUrl || "#",
            imageUrl: bodyData.imageUrl || "https://images.unsplash.com/photo-1548625361-155deee22154?auto=format&fit=crop&w=400&q=80"
          };
          data.push(newItem);
          localStorage.setItem(KEYS.DOKUMENTASI, JSON.stringify(data));
          return mockResponse({ success: true, item: newItem });
        }
      }
      if (url.includes("/api/admin/dokumentasi/")) {
        const id = url.split("/").pop();
        let data = JSON.parse(localStorage.getItem(KEYS.DOKUMENTASI) || "[]");
        if (method === "PUT") {
          data = data.map((item: Dokumentasi) => item.id === id ? { ...item, ...bodyData } : item);
          localStorage.setItem(KEYS.DOKUMENTASI, JSON.stringify(data));
          return mockResponse({ success: true });
        }
        if (method === "DELETE") {
          data = data.filter((item: Dokumentasi) => item.id !== id);
          localStorage.setItem(KEYS.DOKUMENTASI, JSON.stringify(data));
          return mockResponse({ success: true });
        }
      }

      // 6. Sacrament registrations
      if (url.endsWith("/api/sacrament-registrations")) {
        const data = JSON.parse(localStorage.getItem(KEYS.SACRAMENTS) || "[]");
        if (method === "GET") {
          return mockResponse(data);
        }
        if (method === "POST") {
          const newReg: SacramentRegistration = {
            id: `reg-${Date.now()}`,
            fullName: bodyData.fullName,
            phone: bodyData.phone,
            email: bodyData.email,
            sacramentType: bodyData.sacramentType,
            birthPlaceDate: bodyData.birthPlaceDate,
            address: bodyData.address,
            details: bodyData.details,
            status: "Pending",
            createdAt: new Date().toISOString()
          };
          data.push(newReg);
          localStorage.setItem(KEYS.SACRAMENTS, JSON.stringify(data));
          return mockResponse({ success: true, item: newReg });
        }
      }
      if (url.includes("/api/admin/sacrament-registrations/")) {
        const id = url.split("/").pop();
        let data = JSON.parse(localStorage.getItem(KEYS.SACRAMENTS) || "[]");
        if (method === "PUT") {
          data = data.map((item: SacramentRegistration) => item.id === id ? { ...item, ...bodyData } : item);
          localStorage.setItem(KEYS.SACRAMENTS, JSON.stringify(data));
          return mockResponse({ success: true });
        }
      }

      // 7. Suggestions
      if (url.endsWith("/api/suggestions")) {
        const data = JSON.parse(localStorage.getItem(KEYS.SUGGESTIONS) || "[]");
        if (method === "GET") {
          return mockResponse(data);
        }
        if (method === "POST") {
          const newSug: Suggestion = {
            id: `sug-${Date.now()}`,
            name: bodyData.name,
            email: bodyData.email,
            message: bodyData.message,
            createdAt: new Date().toISOString()
          };
          data.push(newSug);
          localStorage.setItem(KEYS.SUGGESTIONS, JSON.stringify(data));
          return mockResponse({ success: true, item: newSug });
        }
      }

      // 8. Admin Login
      if (url.endsWith("/api/admin/login") && method === "POST") {
        if (bodyData.username === "admin" && bodyData.password === "admin") {
          return mockResponse({
            success: true,
            token: "mock-token-sfxd-12345",
            role: "superadmin"
          });
        } else {
          return mockResponse({
            success: false,
            message: "Username atau Password salah. Gunakan admin/admin untuk uji coba."
          }, 401);
        }
      }

      return new Response(JSON.stringify({ error: "Endpoint not mapped" }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    } catch (e) {
      console.error("[MockFetch Error]", e);
      return new Response(JSON.stringify({ error: "Serverless runtime error" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  };

  // Expose on window so our apiFetch helper can call it directly
  (window as any)._mockFetchHandler = mockFetchHandler;

  // Attempt to intercept standard window.fetch
  try {
    Object.defineProperty(window, "fetch", {
      value: mockFetchHandler,
      writable: true,
      configurable: true,
      enumerable: true
    });
  } catch (err) {
    console.warn("Could not define property 'fetch' on window:", err);
    try {
      (window as any).fetch = mockFetchHandler;
    } catch (err2) {
      console.error("Critical: Cannot override window.fetch directly:", err2);
    }
  }
}

// Resilient helper to execute mock API requests even if window.fetch cannot be globally overridden
export async function apiFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  if (typeof window !== "undefined" && (window as any)._mockFetchHandler) {
    return (window as any)._mockFetchHandler(input, init);
  }
  return fetch(input, init);
}

// Utility to wrap response mock
function mockResponse(data: any, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });
}

// Ana sayfada koşan küçük betik: kartlar ekrana yaklaşınca parçaları ve stillerini indirir.
const bench = document.querySelector<HTMLElement>('.tezgah')!;
const style = (href: string) =>
  new Promise<void>((done, fail) => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
    link.addEventListener('load', () => done());
    link.addEventListener('error', fail);
    document.head.append(link);
  });
const near = new IntersectionObserver(
  ([seen]) => {
    if (!seen?.isIntersecting) return;
    near.disconnect();
    // İnmezse kartlar bağlantı olarak durur: boş sahneler kalkar.
    void Promise.all([import('./kartlar.tsx'), style(bench.dataset.stil!)]).then(
      ([{ mount }]) => mount(bench),
      () => bench.querySelectorAll('.alet__sahne').forEach((stage) => stage.remove()),
    );
  },
  { rootMargin: '50% 0px' }, // token-dışı: yarım ekran önce
);
near.observe(bench);

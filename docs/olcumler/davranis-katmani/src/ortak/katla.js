// "İ, I, ı, i" tek harf sayılır, aksanlar düşer: "istanbul", "İSTANBUL", "ISTANBUL" aynı sonucu bulur.
export const katla = (metin) => metin.replace(/[İIı]/g, "i").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const icerir = (metin, aranan) => katla(metin).includes(katla(aranan.trim()));

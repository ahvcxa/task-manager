// Task arayüzü - her görevin sahip olacağı alanları tanımlar
// Bu dosya TypeScript olmadığı için JSDoc ile tanımlıyoruz

/**
 * @typedef {Object} Task
 * @property {number} id - Görevin benzersiz kimliği
 * @property {string} title - Görev başlığı
 * @property {string} description - Görev açıklaması
 * @property {string} priority - Öncelik seviyesi: 'düşük' | 'orta' | 'yüksek'
 * @property {boolean} completed - Görev tamamlandı mı?
 * @property {string} createdAt - Oluşturulma tarihi
 */

// Yeni bir görev nesnesi oluşturmak için yardımcı fonksiyon
export const createTask = (title, description, priority = "orta") => {
  return {
    id: Date.now(), // basit bir id üretme yöntemi
    title: title,
    description: description,
    priority: priority,
    completed: false,
    createdAt: new Date().toLocaleDateString("tr-TR"),
  };
};

// Öncelik renklerini döndüren yardımcı fonksiyon
export const getPriorityColor = (priority) => {
  switch (priority) {
    case "yüksek":
      return "bg-red-100 text-red-700 border-red-300";
    case "orta":
      return "bg-yellow-100 text-yellow-700 border-yellow-300";
    case "düşük":
      return "bg-green-100 text-green-700 border-green-300";
    default:
      return "bg-gray-100 text-gray-700 border-gray-300";
  }
};

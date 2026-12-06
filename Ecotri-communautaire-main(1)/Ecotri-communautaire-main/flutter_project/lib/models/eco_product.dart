class EcoProduct {
  final String id;
  final String nameFr;
  final String nameSw;
  final int price;
  final String unit;
  final String imageUrl;
  final String descFr;
  final String descSw;

  EcoProduct({
    required this.id,
    required this.nameFr,
    required this.nameSw,
    required this.price,
    required this.unit,
    required this.imageUrl,
    required this.descFr,
    required this.descSw,
  });
}

final List<EcoProduct> ecoProductsList = [
  EcoProduct(
    id: 'briquettes',
    nameFr: 'Briquettes Écologiques',
    nameSw: 'Boflo za Kiekologia',
    price: 200,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=300',
    descFr: 'Alternative propre au charbon de bois (Makala). Brûle plus longtemps avec 90% de fumée en moins.',
    descSw: 'Mbadala safi wa mkaa wa miti. Zinaungua zaidi na kupunguza moshi kwa asilimia 90.',
  ),
  EcoProduct(
    id: 'paves',
    nameFr: 'Pavés Écologiques',
    nameSw: 'Matofali ya Plastiki',
    price: 350,
    unit: 'm²',
    imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=300',
    descFr: 'Conçus par fusion thermique de déchets plastiques non biodégradables recyclés.',
    descSw: 'Yametengenezwa kwa kuyeyusha taka za plastiki dhabiti zilizorejelezwa.',
  ),
  EcoProduct(
    id: 'carbokina',
    nameFr: 'Carbokina Biochar',
    nameSw: 'Carbokina Biochar',
    price: 150,
    unit: 'kg',
    imageUrl: 'https://images.unsplash.com/photo-1542442828-287217bfb87f?auto=format&fit=crop&q=80&w=300',
    descFr: 'Produit à Bukavu par la carbonisation des écorces de quinquina de Pharmakina.',
    descSw: 'Mkaa bora kabisa unaotokana na kuchomwa kwa magome ya quinquina ya Pharmakina.',
  ),
  EcoProduct(
    id: 'croutes',
    nameFr: 'Croûtes de Bois',
    nameSw: 'Magome ya Mbao',
    price: 100,
    unit: 'lot',
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=300',
    descFr: 'Résidus séchés pour allumage ultra-rapide. Combustible très économique.',
    descSw: 'Mabaki ya mbao yaliyokaushwa kwa kuwashia majiko kwa haraka na bei nafuu.',
  ),
];

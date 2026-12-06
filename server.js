const http = require("node:http"),
  fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(path.join(__dirname, "store.db"));
db.exec(
  `PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,password TEXT,role TEXT DEFAULT 'customer');CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,name TEXT,category TEXT,price INTEGER,description TEXT,image TEXT,stock INTEGER,sku TEXT UNIQUE,featured INTEGER DEFAULT 0);CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY,user_id INTEGER,customer_name TEXT,email TEXT,address TEXT,subtotal INTEGER,shipping INTEGER,total INTEGER,status TEXT DEFAULT 'placed',created_at TEXT DEFAULT CURRENT_TIMESTAMP);CREATE TABLE IF NOT EXISTS order_items(id INTEGER PRIMARY KEY,order_id INTEGER,product_id INTEGER,name TEXT,sku TEXT,quantity INTEGER,price INTEGER,size TEXT);CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER,expires INTEGER);`,
);
for (const [table, col, def] of [
  ["orders", "payment", "TEXT DEFAULT ''"],
  ["orders", "payment_status", "TEXT DEFAULT 'unverified'"],
  ["orders", "discount", "INTEGER DEFAULT 0"],
  ["order_items", "image", "TEXT DEFAULT ''"],
])
  if (
    !db
      .prepare(`PRAGMA table_info(${table})`)
      .all()
      .some((c) => c.name === col)
  )
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`);
const seed = [
  [
    "ASH LEATHER BIKER JACKET / 01",
    "Outerwear",
    3200,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    19,
    "NRA-OUT-0001",
    0,
  ],
  [
    "SAND LEATHER BIKER JACKET / 02",
    "Outerwear",
    4190,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    26,
    "NRA-OUT-0002",
    0,
  ],
  [
    "MOSS SCULPTED TRENCH / 01",
    "Outerwear",
    5190,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    33,
    "NRA-OUT-0003",
    0,
  ],
  [
    "ECRU SCULPTED TRENCH / 02",
    "Outerwear",
    6190,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    40,
    "NRA-OUT-0004",
    0,
  ],
  [
    "MIDNIGHT TECHNICAL BOMBER / 01",
    "Outerwear",
    7180,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    47,
    "NRA-OUT-0005",
    0,
  ],
  [
    "COBALT TECHNICAL BOMBER / 02",
    "Outerwear",
    8180,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=900&q=85&fit=crop",
    54,
    "NRA-OUT-0006",
    0,
  ],
  [
    "STONE WOOL OVERCOAT / 01",
    "Outerwear",
    9180,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=900&q=85&fit=crop",
    61,
    "NRA-OUT-0007",
    0,
  ],
  [
    "GRAPHITE WOOL OVERCOAT / 02",
    "Outerwear",
    10180,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=900&q=85&fit=crop",
    68,
    "NRA-OUT-0008",
    0,
  ],
  [
    "IVORY OVERSIZED BLAZER / 01",
    "Outerwear",
    11170,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85&fit=crop",
    75,
    "NRA-OUT-0009",
    1,
  ],
  [
    "ONYX OVERSIZED BLAZER / 02",
    "Outerwear",
    12170,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85&fit=crop",
    82,
    "NRA-OUT-0010",
    0,
  ],
  [
    "ASH CROPPED PUFFER / 01",
    "Outerwear",
    13170,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85&fit=crop",
    14,
    "NRA-OUT-0011",
    0,
  ],
  [
    "SAND CROPPED PUFFER / 02",
    "Outerwear",
    14160,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    21,
    "NRA-OUT-0012",
    0,
  ],
  [
    "MOSS UTILITY FIELD JACKET / 01",
    "Outerwear",
    15160,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    28,
    "NRA-OUT-0013",
    0,
  ],
  [
    "ECRU UTILITY FIELD JACKET / 02",
    "Outerwear",
    16160,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    35,
    "NRA-OUT-0014",
    0,
  ],
  [
    "MIDNIGHT DOUBLE-BREASTED COAT / 01",
    "Outerwear",
    17160,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    42,
    "NRA-OUT-0015",
    0,
  ],
  [
    "COBALT DOUBLE-BREASTED COAT / 02",
    "Outerwear",
    18150,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    49,
    "NRA-OUT-0016",
    0,
  ],
  [
    "STONE DENIM TRUCKER / 01",
    "Outerwear",
    3150,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    56,
    "NRA-OUT-0017",
    0,
  ],
  [
    "GRAPHITE DENIM TRUCKER / 02",
    "Outerwear",
    4150,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=900&q=85&fit=crop",
    63,
    "NRA-OUT-0018",
    1,
  ],
  [
    "IVORY SUEDE HARRINGTON / 01",
    "Outerwear",
    5140,
    "Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=900&q=85&fit=crop",
    70,
    "NRA-OUT-0019",
    0,
  ],
  [
    "ONYX SUEDE HARRINGTON / 02",
    "Outerwear",
    6140,
    "Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=900&q=85&fit=crop",
    77,
    "NRA-OUT-0020",
    0,
  ],
  [
    "ASH HEAVYWEIGHT HOODIE / 01",
    "Essentials",
    7140,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    84,
    "NRA-ESS-0021",
    0,
  ],
  [
    "SAND HEAVYWEIGHT HOODIE / 02",
    "Essentials",
    8130,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    16,
    "NRA-ESS-0022",
    0,
  ],
  [
    "MOSS BOXY SWEATSHIRT / 01",
    "Essentials",
    9130,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    23,
    "NRA-ESS-0023",
    0,
  ],
  [
    "ECRU BOXY SWEATSHIRT / 02",
    "Essentials",
    10130,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    30,
    "NRA-ESS-0024",
    0,
  ],
  [
    "MIDNIGHT RIBBED TANK / 01",
    "Essentials",
    11120,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    37,
    "NRA-ESS-0025",
    0,
  ],
  [
    "COBALT RIBBED TANK / 02",
    "Essentials",
    12120,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    44,
    "NRA-ESS-0026",
    0,
  ],
  [
    "STONE SIGNATURE TEE / 01",
    "Essentials",
    13120,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85&fit=crop",
    51,
    "NRA-ESS-0027",
    1,
  ],
  [
    "GRAPHITE SIGNATURE TEE / 02",
    "Essentials",
    14120,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85&fit=crop",
    58,
    "NRA-ESS-0028",
    0,
  ],
  [
    "IVORY RELAXED CREWNECK / 01",
    "Essentials",
    15110,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85&fit=crop",
    65,
    "NRA-ESS-0029",
    0,
  ],
  [
    "ONYX RELAXED CREWNECK / 02",
    "Essentials",
    16110,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=900&q=85&fit=crop",
    72,
    "NRA-ESS-0030",
    0,
  ],
  [
    "ASH MERINO KNIT / 01",
    "Essentials",
    17110,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=900&q=85&fit=crop",
    79,
    "NRA-ESS-0031",
    0,
  ],
  [
    "SAND MERINO KNIT / 02",
    "Essentials",
    18100,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=900&q=85&fit=crop",
    86,
    "NRA-ESS-0032",
    0,
  ],
  [
    "MOSS COTTON POLO / 01",
    "Essentials",
    3100,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    18,
    "NRA-ESS-0033",
    0,
  ],
  [
    "ECRU COTTON POLO / 02",
    "Essentials",
    4100,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    25,
    "NRA-ESS-0034",
    0,
  ],
  [
    "MIDNIGHT LONG SLEEVE TEE / 01",
    "Essentials",
    5100,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    32,
    "NRA-ESS-0035",
    0,
  ],
  [
    "COBALT LONG SLEEVE TEE / 02",
    "Essentials",
    6090,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    39,
    "NRA-ESS-0036",
    1,
  ],
  [
    "STONE ZIP HOODIE / 01",
    "Essentials",
    7090,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    46,
    "NRA-ESS-0037",
    0,
  ],
  [
    "GRAPHITE ZIP HOODIE / 02",
    "Essentials",
    8090,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    53,
    "NRA-ESS-0038",
    0,
  ],
  [
    "IVORY ESSENTIAL VEST / 01",
    "Essentials",
    9080,
    "Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85&fit=crop",
    60,
    "NRA-ESS-0039",
    0,
  ],
  [
    "ONYX ESSENTIAL VEST / 02",
    "Essentials",
    10080,
    "Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=85&fit=crop",
    67,
    "NRA-ESS-0040",
    0,
  ],
  [
    "ASH OXFORD SHIRT / 01",
    "Tops",
    11080,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&fit=crop",
    74,
    "NRA-TOP-0041",
    0,
  ],
  [
    "SAND OXFORD SHIRT / 02",
    "Tops",
    12070,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    81,
    "NRA-TOP-0042",
    0,
  ],
  [
    "MOSS SILK CAMP COLLAR / 01",
    "Tops",
    13070,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    13,
    "NRA-TOP-0043",
    0,
  ],
  [
    "ECRU SILK CAMP COLLAR / 02",
    "Tops",
    14070,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    20,
    "NRA-TOP-0044",
    0,
  ],
  [
    "MIDNIGHT POPLIN OVERSHIRT / 01",
    "Tops",
    15060,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    27,
    "NRA-TOP-0045",
    1,
  ],
  [
    "COBALT POPLIN OVERSHIRT / 02",
    "Tops",
    16060,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    34,
    "NRA-TOP-0046",
    0,
  ],
  [
    "STONE LINEN SHIRT / 01",
    "Tops",
    17060,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    41,
    "NRA-TOP-0047",
    0,
  ],
  [
    "GRAPHITE LINEN SHIRT / 02",
    "Tops",
    18060,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=900&q=85&fit=crop",
    48,
    "NRA-TOP-0048",
    0,
  ],
  [
    "IVORY GRAPHIC TEE / 01",
    "Tops",
    3050,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=900&q=85&fit=crop",
    55,
    "NRA-TOP-0049",
    0,
  ],
  [
    "ONYX GRAPHIC TEE / 02",
    "Tops",
    4050,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=900&q=85&fit=crop",
    62,
    "NRA-TOP-0050",
    0,
  ],
  [
    "ASH TEXTURED POLO / 01",
    "Tops",
    5050,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&fit=crop",
    69,
    "NRA-TOP-0051",
    0,
  ],
  [
    "SAND TEXTURED POLO / 02",
    "Tops",
    6040,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&fit=crop",
    76,
    "NRA-TOP-0052",
    0,
  ],
  [
    "MOSS MESH LAYER TOP / 01",
    "Tops",
    7040,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&fit=crop",
    83,
    "NRA-TOP-0053",
    0,
  ],
  [
    "ECRU MESH LAYER TOP / 02",
    "Tops",
    8040,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    15,
    "NRA-TOP-0054",
    1,
  ],
  [
    "MIDNIGHT CUBAN COLLAR SHIRT / 01",
    "Tops",
    9040,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    22,
    "NRA-TOP-0055",
    0,
  ],
  [
    "COBALT CUBAN COLLAR SHIRT / 02",
    "Tops",
    10030,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    29,
    "NRA-TOP-0056",
    0,
  ],
  [
    "STONE PLEATED SHIRT / 01",
    "Tops",
    11030,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    36,
    "NRA-TOP-0057",
    0,
  ],
  [
    "GRAPHITE PLEATED SHIRT / 02",
    "Tops",
    12030,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    43,
    "NRA-TOP-0058",
    0,
  ],
  [
    "IVORY MOCK NECK TOP / 01",
    "Tops",
    13020,
    "Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    50,
    "NRA-TOP-0059",
    0,
  ],
  [
    "ONYX MOCK NECK TOP / 02",
    "Tops",
    14020,
    "Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=900&q=85&fit=crop",
    57,
    "NRA-TOP-0060",
    0,
  ],
  [
    "ASH WIDE LEG TROUSER / 01",
    "Bottoms",
    15020,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    64,
    "NRA-BOT-0061",
    0,
  ],
  [
    "SAND WIDE LEG TROUSER / 02",
    "Bottoms",
    16010,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    71,
    "NRA-BOT-0062",
    0,
  ],
  [
    "MOSS CARGO PANT / 01",
    "Bottoms",
    17010,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    78,
    "NRA-BOT-0063",
    1,
  ],
  [
    "ECRU CARGO PANT / 02",
    "Bottoms",
    18010,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    85,
    "NRA-BOT-0064",
    0,
  ],
  [
    "MIDNIGHT TAILORED SHORT / 01",
    "Bottoms",
    3000,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    17,
    "NRA-BOT-0065",
    0,
  ],
  [
    "COBALT TAILORED SHORT / 02",
    "Bottoms",
    4000,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=900&q=85&fit=crop",
    24,
    "NRA-BOT-0066",
    0,
  ],
  [
    "STONE RAW DENIM JEAN / 01",
    "Bottoms",
    5000,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=900&q=85&fit=crop",
    31,
    "NRA-BOT-0067",
    0,
  ],
  [
    "GRAPHITE RAW DENIM JEAN / 02",
    "Bottoms",
    6000,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=900&q=85&fit=crop",
    38,
    "NRA-BOT-0068",
    0,
  ],
  [
    "IVORY PLEATED PANT / 01",
    "Bottoms",
    6990,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85&fit=crop",
    45,
    "NRA-BOT-0069",
    0,
  ],
  [
    "ONYX PLEATED PANT / 02",
    "Bottoms",
    7990,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85&fit=crop",
    52,
    "NRA-BOT-0070",
    0,
  ],
  [
    "ASH UTILITY SHORT / 01",
    "Bottoms",
    8990,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85&fit=crop",
    59,
    "NRA-BOT-0071",
    0,
  ],
  [
    "SAND UTILITY SHORT / 02",
    "Bottoms",
    9980,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    66,
    "NRA-BOT-0072",
    1,
  ],
  [
    "MOSS STRAIGHT LEG DENIM / 01",
    "Bottoms",
    10980,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    73,
    "NRA-BOT-0073",
    0,
  ],
  [
    "ECRU STRAIGHT LEG DENIM / 02",
    "Bottoms",
    11980,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    80,
    "NRA-BOT-0074",
    0,
  ],
  [
    "MIDNIGHT RELAXED CHINO / 01",
    "Bottoms",
    12980,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    12,
    "NRA-BOT-0075",
    0,
  ],
  [
    "COBALT RELAXED CHINO / 02",
    "Bottoms",
    13970,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    19,
    "NRA-BOT-0076",
    0,
  ],
  [
    "STONE TRACK PANT / 01",
    "Bottoms",
    14970,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    26,
    "NRA-BOT-0077",
    0,
  ],
  [
    "GRAPHITE TRACK PANT / 02",
    "Bottoms",
    15970,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=900&q=85&fit=crop",
    33,
    "NRA-BOT-0078",
    0,
  ],
  [
    "IVORY WOOL TROUSER / 01",
    "Bottoms",
    16960,
    "Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=900&q=85&fit=crop",
    40,
    "NRA-BOT-0079",
    0,
  ],
  [
    "ONYX WOOL TROUSER / 02",
    "Bottoms",
    17960,
    "Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511196044526-5cb3bcb7071b?w=900&q=85&fit=crop",
    47,
    "NRA-BOT-0080",
    0,
  ],
  [
    "ASH LEATHER CROSSBODY / 01",
    "Accessories",
    2960,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    54,
    "NRA-ACC-0081",
    1,
  ],
  [
    "SAND LEATHER CROSSBODY / 02",
    "Accessories",
    3950,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    61,
    "NRA-ACC-0082",
    0,
  ],
  [
    "MOSS CANVAS TOTE / 01",
    "Accessories",
    4950,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    68,
    "NRA-ACC-0083",
    0,
  ],
  [
    "ECRU CANVAS TOTE / 02",
    "Accessories",
    5950,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    75,
    "NRA-ACC-0084",
    0,
  ],
  [
    "MIDNIGHT METAL CHAIN / 01",
    "Accessories",
    6940,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    82,
    "NRA-ACC-0085",
    0,
  ],
  [
    "COBALT METAL CHAIN / 02",
    "Accessories",
    7940,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    14,
    "NRA-ACC-0086",
    0,
  ],
  [
    "STONE SIGNATURE CAP / 01",
    "Accessories",
    8940,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85&fit=crop",
    21,
    "NRA-ACC-0087",
    0,
  ],
  [
    "GRAPHITE SIGNATURE CAP / 02",
    "Accessories",
    9940,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85&fit=crop",
    28,
    "NRA-ACC-0088",
    0,
  ],
  [
    "IVORY RIBBED BEANIE / 01",
    "Accessories",
    10930,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85&fit=crop",
    35,
    "NRA-ACC-0089",
    0,
  ],
  [
    "ONYX RIBBED BEANIE / 02",
    "Accessories",
    11930,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85&fit=crop",
    42,
    "NRA-ACC-0090",
    1,
  ],
  [
    "ASH MINIMAL BELT / 01",
    "Accessories",
    12930,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85&fit=crop",
    49,
    "NRA-ACC-0091",
    0,
  ],
  [
    "SAND MINIMAL BELT / 02",
    "Accessories",
    13920,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85&fit=crop",
    56,
    "NRA-ACC-0092",
    0,
  ],
  [
    "MOSS SQUARE SUNGLASSES / 01",
    "Accessories",
    14920,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    63,
    "NRA-ACC-0093",
    0,
  ],
  [
    "ECRU SQUARE SUNGLASSES / 02",
    "Accessories",
    15920,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    70,
    "NRA-ACC-0094",
    0,
  ],
  [
    "MIDNIGHT LEATHER WALLET / 01",
    "Accessories",
    16920,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    77,
    "NRA-ACC-0095",
    0,
  ],
  [
    "COBALT LEATHER WALLET / 02",
    "Accessories",
    17910,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    84,
    "NRA-ACC-0096",
    0,
  ],
  [
    "STONE STUDIO SCARF / 01",
    "Accessories",
    2910,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    16,
    "NRA-ACC-0097",
    0,
  ],
  [
    "GRAPHITE STUDIO SCARF / 02",
    "Accessories",
    3910,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    23,
    "NRA-ACC-0098",
    0,
  ],
  [
    "IVORY WEEKENDER BAG / 01",
    "Accessories",
    4900,
    "Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85&fit=crop",
    30,
    "NRA-ACC-0099",
    1,
  ],
  [
    "ONYX WEEKENDER BAG / 02",
    "Accessories",
    5900,
    "Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85&fit=crop",
    37,
    "NRA-ACC-0100",
    0,
  ],
  [
    "ASH LEATHER LOW TOP / 01",
    "Footwear",
    6900,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85&fit=crop",
    44,
    "NRA-FOO-0101",
    0,
  ],
  [
    "SAND LEATHER LOW TOP / 02",
    "Footwear",
    7890,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    51,
    "NRA-FOO-0102",
    0,
  ],
  [
    "MOSS CHUNKY RUNNER / 01",
    "Footwear",
    8890,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    58,
    "NRA-FOO-0103",
    0,
  ],
  [
    "ECRU CHUNKY RUNNER / 02",
    "Footwear",
    9890,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    65,
    "NRA-FOO-0104",
    0,
  ],
  [
    "MIDNIGHT SUEDE LOAFER / 01",
    "Footwear",
    10880,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    72,
    "NRA-FOO-0105",
    0,
  ],
  [
    "COBALT SUEDE LOAFER / 02",
    "Footwear",
    11880,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    79,
    "NRA-FOO-0106",
    0,
  ],
  [
    "STONE MINIMAL SNEAKER / 01",
    "Footwear",
    12880,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    86,
    "NRA-FOO-0107",
    0,
  ],
  [
    "GRAPHITE MINIMAL SNEAKER / 02",
    "Footwear",
    13880,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&fit=crop",
    18,
    "NRA-FOO-0108",
    1,
  ],
  [
    "IVORY CHELSEA BOOT / 01",
    "Footwear",
    14870,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&fit=crop",
    25,
    "NRA-FOO-0109",
    0,
  ],
  [
    "ONYX CHELSEA BOOT / 02",
    "Footwear",
    15870,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&fit=crop",
    32,
    "NRA-FOO-0110",
    0,
  ],
  [
    "ASH CANVAS HIGH TOP / 01",
    "Footwear",
    16870,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85&fit=crop",
    39,
    "NRA-FOO-0111",
    0,
  ],
  [
    "SAND CANVAS HIGH TOP / 02",
    "Footwear",
    17860,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85&fit=crop",
    46,
    "NRA-FOO-0112",
    0,
  ],
  [
    "MOSS TRAIL SNEAKER / 01",
    "Footwear",
    2860,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85&fit=crop",
    53,
    "NRA-FOO-0113",
    0,
  ],
  [
    "ECRU TRAIL SNEAKER / 02",
    "Footwear",
    3860,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    60,
    "NRA-FOO-0114",
    0,
  ],
  [
    "MIDNIGHT DERBY SHOE / 01",
    "Footwear",
    4860,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    67,
    "NRA-FOO-0115",
    0,
  ],
  [
    "COBALT DERBY SHOE / 02",
    "Footwear",
    5850,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    74,
    "NRA-FOO-0116",
    0,
  ],
  [
    "STONE SLIDE SANDAL / 01",
    "Footwear",
    6850,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    81,
    "NRA-FOO-0117",
    1,
  ],
  [
    "GRAPHITE SLIDE SANDAL / 02",
    "Footwear",
    7850,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    13,
    "NRA-FOO-0118",
    0,
  ],
  [
    "IVORY RETRO RUNNER / 01",
    "Footwear",
    8840,
    "Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    20,
    "NRA-FOO-0119",
    0,
  ],
  [
    "ONYX RETRO RUNNER / 02",
    "Footwear",
    9840,
    "Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&fit=crop",
    27,
    "NRA-FOO-0120",
    0,
  ],
  [
    "STUDIO ASH LEATHER BIKER JACKET / 03",
    "Outerwear",
    3700,
    "Studio edition. Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    19,
    "OFF-OUT-0121",
    1,
  ],
  [
    "STUDIO SAND LEATHER BIKER JACKET / 03",
    "Outerwear",
    4690,
    "Studio edition. Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85&fit=crop",
    26,
    "OFF-OUT-0122",
    0,
  ],
  [
    "STUDIO MOSS SCULPTED TRENCH / 03",
    "Outerwear",
    5690,
    "Studio edition. Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    33,
    "OFF-OUT-0123",
    0,
  ],
  [
    "STUDIO ECRU SCULPTED TRENCH / 03",
    "Outerwear",
    6690,
    "Studio edition. Edition 02. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    40,
    "OFF-OUT-0124",
    0,
  ],
  [
    "STUDIO MIDNIGHT TECHNICAL BOMBER / 03",
    "Outerwear",
    7680,
    "Studio edition. Edition 01. Precision-cut outerwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=85&fit=crop",
    47,
    "OFF-OUT-0125",
    0,
  ],
  [
    "STUDIO ASH HEAVYWEIGHT HOODIE / 03",
    "Essentials",
    7640,
    "Studio edition. Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    84,
    "OFF-ESS-0126",
    1,
  ],
  [
    "STUDIO SAND HEAVYWEIGHT HOODIE / 03",
    "Essentials",
    8630,
    "Studio edition. Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    16,
    "OFF-ESS-0127",
    0,
  ],
  [
    "STUDIO MOSS BOXY SWEATSHIRT / 03",
    "Essentials",
    9630,
    "Studio edition. Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&fit=crop",
    23,
    "OFF-ESS-0128",
    0,
  ],
  [
    "STUDIO ECRU BOXY SWEATSHIRT / 03",
    "Essentials",
    10630,
    "Studio edition. Edition 02. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    30,
    "OFF-ESS-0129",
    0,
  ],
  [
    "STUDIO MIDNIGHT RIBBED TANK / 03",
    "Essentials",
    11620,
    "Studio edition. Edition 01. Precision-cut essentials from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=85&fit=crop",
    37,
    "OFF-ESS-0130",
    0,
  ],
  [
    "STUDIO ASH OXFORD SHIRT / 03",
    "Tops",
    11580,
    "Studio edition. Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&fit=crop",
    74,
    "OFF-TOP-0131",
    1,
  ],
  [
    "STUDIO SAND OXFORD SHIRT / 03",
    "Tops",
    12570,
    "Studio edition. Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    81,
    "OFF-TOP-0132",
    0,
  ],
  [
    "STUDIO MOSS SILK CAMP COLLAR / 03",
    "Tops",
    13570,
    "Studio edition. Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    13,
    "OFF-TOP-0133",
    0,
  ],
  [
    "STUDIO ECRU SILK CAMP COLLAR / 03",
    "Tops",
    14570,
    "Studio edition. Edition 02. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&fit=crop",
    20,
    "OFF-TOP-0134",
    0,
  ],
  [
    "STUDIO MIDNIGHT POPLIN OVERSHIRT / 03",
    "Tops",
    15560,
    "Studio edition. Edition 01. Precision-cut tops from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=900&q=85&fit=crop",
    27,
    "OFF-TOP-0135",
    0,
  ],
  [
    "STUDIO ASH WIDE LEG TROUSER / 03",
    "Bottoms",
    15520,
    "Studio edition. Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    64,
    "OFF-BOT-0136",
    1,
  ],
  [
    "STUDIO SAND WIDE LEG TROUSER / 03",
    "Bottoms",
    16510,
    "Studio edition. Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=85&fit=crop",
    71,
    "OFF-BOT-0137",
    0,
  ],
  [
    "STUDIO MOSS CARGO PANT / 03",
    "Bottoms",
    17510,
    "Studio edition. Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    78,
    "OFF-BOT-0138",
    0,
  ],
  [
    "STUDIO ECRU CARGO PANT / 03",
    "Bottoms",
    18510,
    "Studio edition. Edition 02. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    85,
    "OFF-BOT-0139",
    0,
  ],
  [
    "STUDIO MIDNIGHT TAILORED SHORT / 03",
    "Bottoms",
    3500,
    "Studio edition. Edition 01. Precision-cut bottoms from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&fit=crop",
    17,
    "OFF-BOT-0140",
    0,
  ],
  [
    "STUDIO ASH LEATHER CROSSBODY / 03",
    "Accessories",
    3460,
    "Studio edition. Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    54,
    "OFF-ACC-0141",
    1,
  ],
  [
    "STUDIO SAND LEATHER CROSSBODY / 03",
    "Accessories",
    4450,
    "Studio edition. Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    61,
    "OFF-ACC-0142",
    0,
  ],
  [
    "STUDIO MOSS CANVAS TOTE / 03",
    "Accessories",
    5450,
    "Studio edition. Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&fit=crop",
    68,
    "OFF-ACC-0143",
    0,
  ],
  [
    "STUDIO ECRU CANVAS TOTE / 03",
    "Accessories",
    6450,
    "Studio edition. Edition 02. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    75,
    "OFF-ACC-0144",
    0,
  ],
  [
    "STUDIO MIDNIGHT METAL CHAIN / 03",
    "Accessories",
    7440,
    "Studio edition. Edition 01. Precision-cut accessories from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=900&q=85&fit=crop",
    82,
    "OFF-ACC-0145",
    0,
  ],
  [
    "STUDIO ASH LEATHER LOW TOP / 03",
    "Footwear",
    7400,
    "Studio edition. Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85&fit=crop",
    44,
    "OFF-FOO-0146",
    1,
  ],
  [
    "STUDIO SAND LEATHER LOW TOP / 03",
    "Footwear",
    8390,
    "Studio edition. Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    51,
    "OFF-FOO-0147",
    0,
  ],
  [
    "STUDIO MOSS CHUNKY RUNNER / 03",
    "Footwear",
    9390,
    "Studio edition. Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    58,
    "OFF-FOO-0148",
    0,
  ],
  [
    "STUDIO ECRU CHUNKY RUNNER / 03",
    "Footwear",
    10390,
    "Studio edition. Edition 02. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=85&fit=crop",
    65,
    "OFF-FOO-0149",
    0,
  ],
  [
    "STUDIO MIDNIGHT SUEDE LOAFER / 03",
    "Footwear",
    11380,
    "Studio edition. Edition 01. Precision-cut footwear from the OFFMODE collection. A statement in form and function.",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85&fit=crop",
    72,
    "OFF-FOO-0150",
    0,
  ],
];
if (!db.prepare("SELECT id FROM products LIMIT 1").get()) {
  const s = db.prepare(
    "INSERT INTO products(name,category,price,description,image,stock,sku,featured) VALUES(?,?,?,?,?,?,?,?)",
  );
  seed.forEach((x) => s.run(...x));
}
if (
  !db
    .prepare("PRAGMA table_info(users)")
    .all()
    .some((c) => c.name === "disabled")
)
  db.exec("ALTER TABLE users ADD COLUMN disabled INTEGER DEFAULT 0");
const hash = (p, s) => crypto.scryptSync(p, s, 64).toString("hex");
const json = (r, status, obj) => {
  r.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });
  r.end(JSON.stringify(obj));
};
const read = async (req) => {
  let chunks = [];
  for await (const c of req) {
    chunks.push(c);
    if (Buffer.concat(chunks).length > 1e6) throw Error("Request too large");
  }
  return JSON.parse(Buffer.concat(chunks).toString() || "{}");
};
const auth = (req) => {
  let token = (req.headers.authorization || "").replace(/^Bearer /, "");
  return db
    .prepare(
      "SELECT users.id,users.name,users.email,users.role FROM sessions JOIN users ON sessions.user_id=users.id WHERE sessions.token=? AND sessions.expires>? AND COALESCE(users.disabled,0)=0",
    )
    .get(token, Date.now());
};
const admin = (req) => {
  let u = auth(req);
  if (!u || u.role !== "admin")
    throw Object.assign(Error("Admin access required"), { status: 403 });
  return u;
};
const patterns = {
  0: "nnnwwnwnn",
  1: "wnnwnnnnw",
  2: "nnwwnnnnw",
  3: "wnwwnnnnn",
  4: "nnnwwnnnw",
  5: "wnnwwnnnn",
  6: "nnwwwnnnn",
  7: "nnnwnnwnw",
  8: "wnnwnnwnn",
  9: "nnwwnnwnn",
  A: "wnnnnwnnw",
  B: "nnwnnwnnw",
  C: "wnwnnwnnn",
  D: "nnnnwwnnw",
  E: "wnnnwwnnn",
  F: "nnwnwwnnn",
  G: "nnnnnwwnw",
  H: "wnnnnwwnn",
  I: "nnwnnwwnn",
  J: "nnnnwwwnn",
  K: "wnnnnnnww",
  L: "nnwnnnnww",
  M: "wnwnnnnwn",
  N: "nnnnwnnww",
  O: "wnnnwnnwn",
  P: "nnwnwnnwn",
  Q: "nnnnnnwww",
  R: "wnnnnnwwn",
  S: "nnwnnnwwn",
  T: "nnnnwnwwn",
  U: "wwnnnnnnw",
  V: "nwwnnnnnw",
  W: "wwwnnnnnn",
  X: "nwnnwnnnw",
  Y: "wwnnwnnnn",
  Z: "nwwnwnnnn",
  "-": "nwnnnnwnw",
  "*": "nwnnwnwnn",
};
function barcode(value) {
  value =
    "*" +
    String(value)
      .toUpperCase()
      .replace(/[^A-Z0-9-]/g, "") +
    "*";
  let x = 14,
    rects = "";
  for (let ch of value) {
    let p = patterns[ch] || patterns["-"];
    for (let i = 0; i < 9; i++) {
      let w = p[i] === "w" ? 5 : 2;
      if (i % 2 === 0)
        rects += `<rect x="${x}" y="8" width="${w}" height="74"/>`;
      x += w;
    }
    x += 3;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x + 14} 110" width="${x + 14}" height="110"><rect width="100%" height="100%" fill="white"/><g fill="black">${rects}</g><text x="${x / 2}" y="102" font-family="monospace" font-size="13" text-anchor="middle">${value.slice(1, -1)}</text></svg>`;
}
const mime = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};
const server = http.createServer(async (req, res) => {
  try {
    let url = new URL(req.url, "http://localhost"),
      p = url.pathname;
    if (p.startsWith("/api/")) {
      if (p === "/api/products" && req.method === "GET")
        return json(
          res,
          200,
          db
            .prepare("SELECT * FROM products ORDER BY featured DESC,id DESC")
            .all(),
        );
      if (p === "/api/me" && req.method === "GET")
        return json(res, 200, { user: auth(req) || null });
      if (p === "/api/register" && req.method === "POST") {
        let b = await read(req);
        if (!b.name || !b.email || !b.password || b.password.length < 8)
          throw Error("Name, email and password (8+ chars) required");
        let salt = crypto.randomBytes(16).toString("hex");
        let result = db
          .prepare("INSERT INTO users(name,email,password) VALUES(?,?,?)")
          .run(
            String(b.name).slice(0, 80),
            String(b.email).toLowerCase().trim(),
            salt + ":" + hash(b.password, salt),
          );
        return json(res, 201, { id: result.lastInsertRowid.toString() });
      }
      if (p === "/api/login" && req.method === "POST") {
        let b = await read(req),
          u = db.prepare("SELECT * FROM users WHERE email=?").get(
            String(b.email || "")
              .toLowerCase()
              .trim(),
          );
        if (!u || u.disabled)
          return json(res, 401, { error: "Invalid credentials" });
        let [salt, h] = u.password.split(":");
        if (
          !crypto.timingSafeEqual(
            Buffer.from(hash(String(b.password || ""), salt), "hex"),
            Buffer.from(h, "hex"),
          )
        )
          return json(res, 401, { error: "Invalid credentials" });
        let token = crypto.randomBytes(32).toString("hex");
        db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(
          token,
          u.id,
          Date.now() + 7 * 86400000,
        );
        return json(res, 200, {
          token,
          user: { id: u.id, name: u.name, email: u.email, role: u.role },
        });
      }
      if (p === "/api/orders" && req.method === "GET") {
        let u = auth(req);
        if (!u) return json(res, 401, { error: "Login required" });
        let orders = db
          .prepare("SELECT * FROM orders WHERE user_id=? ORDER BY id DESC")
          .all(u.id);
        return json(
          res,
          200,
          orders.map((o) => ({
            ...o,
            items: db
              .prepare("SELECT * FROM order_items WHERE order_id=?")
              .all(o.id),
          })),
        );
      }
      if (p === "/api/orders" && req.method === "POST") {
        let u = auth(req);
        if (!u) return json(res, 401, { error: "Please log in to checkout" });
        let b = await read(req);
        if (!b.address || !Array.isArray(b.items) || !b.items.length)
          throw Error("Address and items required");
        let result = db.transaction ? null : null;
        db.exec("BEGIN IMMEDIATE");
        try {
          let items = b.items.map((i) => {
            let p = db
                .prepare("SELECT * FROM products WHERE id=?")
                .get(Number(i.id)),
              qty = Number(i.quantity);
            if (
              !p ||
              !Number.isInteger(qty) ||
              qty < 1 ||
              qty > p.stock ||
              !["XS", "S", "M", "L", "XL"].includes(i.size)
            )
              throw Error("Invalid item, size or insufficient stock");
            return { ...p, quantity: qty, size: i.size };
          });
          let quantities = new Map();
          for (let i of items) {
            let q = (quantities.get(i.id) || 0) + i.quantity;
            if (q > i.stock) throw Error("Insufficient combined stock");
            quantities.set(i.id, q);
          }
          let subtotal = items.reduce((a, i) => a + i.price * i.quantity, 0),
            shipping = subtotal >= 12000 ? 0 : 499,
            discount = b.coupon === "OFF10" ? Math.floor(subtotal * 0.1) : 0,
            total = subtotal + shipping - discount;
          let payment = b.payment || "cod";
          if (
            ![
              "upi",
              "credit_card",
              "debit_card",
              "net_banking",
              "qr",
              "wallet",
              "emi",
              "cod",
            ].includes(payment)
          )
            throw Error("Invalid payment method");
          let order = db
            .prepare(
              "INSERT INTO orders(user_id,customer_name,email,address,subtotal,shipping,total) VALUES(?,?,?,?,?,?,?)",
            )
            .run(
              u.id,
              u.name,
              u.email,
              String(b.address).slice(0, 500),
              subtotal,
              shipping,
              total,
            );
          db.prepare(
            "UPDATE orders SET payment=?,payment_status=?,discount=? WHERE id=?",
          ).run(
            payment,
            payment === "cod" ? "pending collection" : "demo / unpaid",
            discount,
            order.lastInsertRowid,
          );
          for (let i of items) {
            db.prepare(
              "INSERT INTO order_items(order_id,product_id,name,sku,quantity,price,size,image) VALUES(?,?,?,?,?,?,?,?)",
            ).run(
              order.lastInsertRowid,
              i.id,
              i.name,
              i.sku,
              i.quantity,
              i.price,
              i.size,
              i.image,
            );
            db.prepare("UPDATE products SET stock=stock-? WHERE id=?").run(
              i.quantity,
              i.id,
            );
          }
          db.exec("COMMIT");
          return json(res, 201, {
            orderId: Number(order.lastInsertRowid),
            total,
            subtotal,
            shipping,
          });
        } catch (e) {
          db.exec("ROLLBACK");
          throw e;
        }
      }
      if (p === "/api/admin/pos" && req.method === "POST") {
        let u = admin(req),
          b = await read(req);
        if (
          !["cash", "upi", "credit_card", "debit_card", "qr", "split"].includes(
            b.payment,
          ) ||
          !Array.isArray(b.items) ||
          !b.items.length
        )
          throw Error("Invalid sale");
        db.exec("BEGIN IMMEDIATE");
        try {
          let items = [],
            seen = new Map();
          for (let i of b.items) {
            let x = db
                .prepare("SELECT * FROM products WHERE id=?")
                .get(Number(i.id)),
              q = Number(i.quantity);
            if (
              !x ||
              !Number.isInteger(q) ||
              q < 1 ||
              !["XS", "S", "M", "L", "XL"].includes(i.size)
            )
              throw Error("Invalid item");
            let sum = (seen.get(x.id) || 0) + q;
            if (sum > x.stock) throw Error("Insufficient stock");
            seen.set(x.id, sum);
            items.push({ ...x, quantity: q, size: i.size });
          }
          let total = items.reduce((a, x) => a + x.price * x.quantity, 0);
          let o = db
            .prepare(
              "INSERT INTO orders(user_id,customer_name,email,address,subtotal,shipping,total,status) VALUES(?,?,?,?,?,?,?,?)",
            )
            .run(
              u.id,
              String(b.customer || "Walk-in").slice(0, 80),
              u.email,
              "POS / " + b.payment,
              total,
              0,
              total,
              "delivered",
            );
          db.prepare(
            "UPDATE orders SET payment=?,payment_status=? WHERE id=?",
          ).run(b.payment, "manual / unverified", o.lastInsertRowid);
          for (let x of items) {
            db.prepare(
              "INSERT INTO order_items(order_id,product_id,name,sku,quantity,price,size,image) VALUES(?,?,?,?,?,?,?,?)",
            ).run(
              o.lastInsertRowid,
              x.id,
              x.name,
              x.sku,
              x.quantity,
              x.price,
              x.size,
              x.image,
            );
            db.prepare("UPDATE products SET stock=stock-? WHERE id=?").run(
              x.quantity,
              x.id,
            );
          }
          db.exec("COMMIT");
          return json(res, 201, { orderId: Number(o.lastInsertRowid), total });
        } catch (e) {
          db.exec("ROLLBACK");
          throw e;
        }
      }
      if (p === "/api/admin/summary" && req.method === "GET") {
        admin(req);
        return json(res, 200, {
          products: db.prepare("SELECT COUNT(*) n FROM products").get().n,
          customers: db
            .prepare("SELECT COUNT(*) n FROM users WHERE role='customer'")
            .get().n,
          orders: db.prepare("SELECT COUNT(*) n FROM orders").get().n,
          revenue: db
            .prepare(
              "SELECT COALESCE(SUM(total),0) n FROM orders WHERE status!='cancelled'",
            )
            .get().n,
          lowStock: db
            .prepare("SELECT COUNT(*) n FROM products WHERE stock<10")
            .get().n,
        });
      }
      if (p === "/api/admin/users" && req.method === "GET") {
        admin(req);
        return json(
          res,
          200,
          db
            .prepare(
              "SELECT u.id,u.name,u.email,u.role,u.disabled,COUNT(o.id) order_count,COALESCE(SUM(o.total),0) spent FROM users u LEFT JOIN orders o ON o.user_id=u.id GROUP BY u.id ORDER BY u.id DESC",
            )
            .all(),
        );
      }
      if (/^\/api\/admin\/users\/\d+$/.test(p) && req.method === "PATCH") {
        let me = admin(req),
          id = Number(p.split("/").pop()),
          b = await read(req),
          u = db.prepare("SELECT id,role FROM users WHERE id=?").get(id);
        if (!u) return json(res, 404, { error: "User not found" });
        if (u.role === "admin" || id === me.id)
          return json(res, 403, {
            error: "Admin accounts cannot be changed here",
          });
        if (
          typeof b.name !== "string" ||
          !b.name.trim() ||
          typeof b.email !== "string" ||
          !/^\S+@\S+\.\S+$/.test(b.email)
        )
          throw Error("Valid name and email required");
        db.prepare("UPDATE users SET name=?,email=?,disabled=? WHERE id=?").run(
          b.name.trim().slice(0, 80),
          b.email.toLowerCase().trim(),
          b.disabled ? 1 : 0,
          id,
        );
        if (b.disabled)
          db.prepare("DELETE FROM sessions WHERE user_id=?").run(id);
        return json(res, 200, { ok: true });
      }
      if (/^\/api\/admin\/products\/\d+$/.test(p) && req.method === "PUT") {
        admin(req);
        let id = Number(p.split("/").pop()),
          b = await read(req);
        if (
          !b.name ||
          !b.sku ||
          !Number.isInteger(+b.price) ||
          +b.price < 0 ||
          !Number.isInteger(+b.stock) ||
          +b.stock < 0
        )
          throw Error("Invalid product data");
        let r = db
          .prepare(
            "UPDATE products SET name=?,category=?,price=?,description=?,image=?,stock=?,sku=?,featured=? WHERE id=?",
          )
          .run(
            String(b.name).slice(0, 160),
            String(b.category || "Essentials").slice(0, 60),
            +b.price,
            String(b.description || "").slice(0, 2000),
            String(b.image || "").slice(0, 2000),
            +b.stock,
            String(b.sku).slice(0, 80),
            b.featured ? 1 : 0,
            id,
          );
        return json(
          res,
          r.changes ? 200 : 404,
          r.changes ? { ok: true } : { error: "Product not found" },
        );
      }
      if (p === "/api/admin/orders/details" && req.method === "GET") {
        admin(req);
        return json(
          res,
          200,
          db
            .prepare("SELECT * FROM orders ORDER BY id DESC")
            .all()
            .map((o) => ({
              ...o,
              items: db
                .prepare("SELECT * FROM order_items WHERE order_id=?")
                .all(o.id),
            })),
        );
      }
      if (p === "/api/admin/export" && req.method === "GET") {
        admin(req);
        let table = url.searchParams.get("table");
        if (!["products", "users", "orders", "order_items"].includes(table))
          throw Error("Invalid export");
        let rows =
          table === "users"
            ? db.prepare("SELECT id,name,email,role,disabled FROM users").all()
            : db.prepare("SELECT * FROM " + table).all();
        let cols = rows.length ? Object.keys(rows[0]) : [];
        let csv = [
          cols.join(","),
          ...rows.map((row) =>
            cols
              .map((c) => '"' + String(row[c] ?? "").replace(/"/g, '""') + '"')
              .join(","),
          ),
        ].join("\r\n");
        res.writeHead(200, {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="' + table + '.csv"',
          "Cache-Control": "no-store",
        });
        return res.end(csv);
      }
      if (p === "/api/admin/orders" && req.method === "GET") {
        admin(req);
        return json(
          res,
          200,
          db.prepare("SELECT * FROM orders ORDER BY id DESC").all(),
        );
      }
      if (p === "/api/admin/products" && req.method === "POST") {
        admin(req);
        let b = await read(req);
        if (
          !b.name ||
          !b.sku ||
          !Number.isInteger(+b.price) ||
          +b.price < 0 ||
          !Number.isInteger(+b.stock) ||
          +b.stock < 0
        )
          throw Error("Invalid product data");
        let r = db
          .prepare(
            "INSERT INTO products(name,category,price,description,image,stock,sku,featured) VALUES(?,?,?,?,?,?,?,?)",
          )
          .run(
            b.name,
            b.category || "Essentials",
            +b.price,
            b.description || "",
            b.image || "",
            +b.stock,
            b.sku,
            b.featured ? 1 : 0,
          );
        return json(res, 201, { id: Number(r.lastInsertRowid) });
      }
      if (p.startsWith("/api/admin/products/") && req.method === "DELETE") {
        admin(req);
        db.prepare("DELETE FROM products WHERE id=?").run(
          Number(p.split("/").pop()),
        );
        return json(res, 200, { ok: true });
      }
      if (p.startsWith("/api/admin/orders/") && req.method === "PATCH") {
        admin(req);
        let b = await read(req);
        if (
          !["placed", "packed", "shipped", "delivered", "cancelled"].includes(
            b.status,
          )
        )
          throw Error("Invalid status");
        db.prepare("UPDATE orders SET status=? WHERE id=?").run(
          b.status,
          Number(p.split("/").pop()),
        );
        return json(res, 200, { ok: true });
      }
      if (p.startsWith("/api/barcode/")) {
        let sku = decodeURIComponent(p.split("/").pop());
        res.writeHead(200, { "Content-Type": "image/svg+xml" });
        return res.end(barcode(sku));
      }
      return json(res, 404, { error: "Endpoint not found" });
    }
    let f = path.resolve(
      __dirname,
      "public",
      p === "/" ? "index.html" : "." + decodeURIComponent(p),
    );
    if (
      !f.startsWith(path.join(__dirname, "public") + path.sep) &&
      f !== path.join(__dirname, "public", "index.html")
    ) {
      res.writeHead(403);
      return res.end("Forbidden");
    }
    fs.readFile(f, (err, data) => {
      if (err) {
        res.writeHead(404);
        return res.end("Not found");
      }
      res.writeHead(200, {
        "Content-Type": mime[path.extname(f)] || "application/octet-stream",
      });
      res.end(data);
    });
  } catch (e) {
    json(res, e.status || (/UNIQUE/.test(e.message) ? 409 : 400), {
      error: /UNIQUE/.test(e.message)
        ? "Email or SKU already exists"
        : e.message,
    });
  }
});
const port = process.env.PORT || 3001;
server.listen(port, () =>
  console.log(`OFFMODE running at http://localhost:${port}`),
);

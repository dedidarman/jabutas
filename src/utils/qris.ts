function tlv(tag: string, value: string): string {
  const len = value.length.toString().padStart(2, '0');
  return `${tag}${len}${value}`;
}

/**
 * Standard CRC-16/CCITT-FALSE used in EMVCo / QRIS specification (poly 0x1021, init 0xFFFF).
 */
function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export const OFFICIAL_QRIS_IMAGE =
  './assets/aistudio/WhatsApp_Image_2026-12-18_at_18.45.33_62b7355f.jpeg';

export const OFFICIAL_QRIS_META = {
  merchantName: 'SABINA COLLECTION',
  nmid: 'ID1023280480964',
  acquirerCode: '93600008',
};

/**
 * Exact EMVCo static QRIS payload decoded from the official Sabina Collection QRIS card.
 */
const OFFICIAL_STATIC_QRIS =
  '00020101021126690021ID.CO.BANKMANDIRI.WWW01189360000801391901620211713919016230303UKE51440014ID.CO.QRIS.WWW0215ID10232804809640303UKE5204274153033605802ID5917Sabina Collection6012Medan (Kota)61052021762070703A016304B007';

export const PAYMENT_TIMEOUT_SECONDS = 5 * 60;

export interface QrisPayloadParams {
  amount: number;
  invoiceId: string;
}

/**
 * Converts Sabina Collection's official static QRIS into a Dynamic QRIS payload
 * with Tag 01 = 12 (Dynamic) and Tag 54 = exact IDR amount so banking/e-wallet
 * apps populate the exact payment total automatically upon scanning.
 */
export function buildDynamicQrisPayload({ amount }: QrisPayloadParams): string {
  const cleanAmount = Math.max(1000, Math.round(amount)).toString();
  const tag54 = tlv('54', cleanAmount);

  // Strip the trailing 4-char CRC, switch initiation method 11 -> 12, and inject Tag 54 before 5802ID
  let bodyWithoutCrc = OFFICIAL_STATIC_QRIS.slice(0, -4);
  bodyWithoutCrc = bodyWithoutCrc.replace('000201010211', '000201010212');
  bodyWithoutCrc = bodyWithoutCrc.replace('5802ID', `${tag54}5802ID`);

  return bodyWithoutCrc + crc16Ccitt(bodyWithoutCrc);
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

import multer from "multer";
import patch from "node:path";
import crypto from "node:crypto";
import path from "node:path";

// PEGA O PRÓPRIO DIRETÓRIO COMO UM PONTO DE PARTIDA EX: ./../../tmp
const TMP_FOLDER = path.resolve(__dirname, "..", "..", "tmp");

// CRIAR UMA PASTA TEMPORÁRIA ONDE FICA O ARQUIVO CAPITURADO DO BACKEND AFIM DE MANIPULAR ANTES DE IR NA PASTA DE UPLOADS
const UPLOADS_FOLDER = path.relative(TMP_FOLDER, "uploads");

// DEFINIR O TAMANHO MÁXIMO DE UM ARQUIVO QUE É ACEITÁVEL
const MAX_FILE_SIZE = 1024 * 1024 * 3; // 3MB

//QUAIS TIPOS E FORMATOS DE IMAGENS ACEITÁVEIS
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];

//
const MULTER = {
  // permite manipular o arquivo no proprio disco que a API está rodando
  storage: multer.diskStorage({
    destination: TMP_FOLDER,
    filename(request, file, callback) {
      // É importante para que os arquivos não corram o risco de se super por.
      const fileHash = crypto.randomBytes(10).toString("hex");
      // nome original do proprio arquivo
      const fileName = `${fileHash}- ${file.originalname}`;

      return callback(null, fileName);
    },
  }),
};

export {
  TMP_FOLDER,
  UPLOADS_FOLDER,
  MULTER,
  MAX_FILE_SIZE,
  ACCEPTED_IMAGE_TYPES,
};

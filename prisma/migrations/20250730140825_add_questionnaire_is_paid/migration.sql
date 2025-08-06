-- DropIndex
DROP INDEX `AnswerOption_questionId_fkey` ON `answeroption`;

-- DropIndex
DROP INDEX `Question_questionnaireId_fkey` ON `question`;

-- DropIndex
DROP INDEX `Questionnaire_categoryId_fkey` ON `questionnaire`;

-- DropIndex
DROP INDEX `Questionnaire_ownerId_fkey` ON `questionnaire`;

-- DropIndex
DROP INDEX `QuestionnaireEditor_userId_fkey` ON `questionnaireeditor`;

-- AlterTable
ALTER TABLE `questionnaire` ADD COLUMN `isPaid` BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE `Profile` ADD CONSTRAINT `Profile_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Questionnaire` ADD CONSTRAINT `Questionnaire_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Questionnaire` ADD CONSTRAINT `Questionnaire_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `QuestionnaireEditor` ADD CONSTRAINT `QuestionnaireEditor_questionnaireId_fkey` FOREIGN KEY (`questionnaireId`) REFERENCES `Questionnaire`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `QuestionnaireEditor` ADD CONSTRAINT `QuestionnaireEditor_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Question` ADD CONSTRAINT `Question_questionnaireId_fkey` FOREIGN KEY (`questionnaireId`) REFERENCES `Questionnaire`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AnswerOption` ADD CONSTRAINT `AnswerOption_questionId_fkey` FOREIGN KEY (`questionId`) REFERENCES `Question`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

import { useRef, useState } from 'react';
import {
  Button,
  Container,
  Group,
  Stack,
  Text,
  Title,
  Paper,
  Box,
  Center,
} from '@mantine/core';
import { Dropzone } from '@mantine/dropzone';
import IconCloudUpload from '@tabler/icons-react/dist/esm/icons/IconCloudUpload';
import IconFile from '@tabler/icons-react/dist/esm/icons/IconFile';
import { useNavigate } from 'react-router-dom';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const openRef = useRef<() => void>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadDate, setUploadDate] = useState<Date | null>(null);
  const navigate = useNavigate();

  const handleFile = (files: File[]) => {
    const file = files[0];
    setSelectedFile(file);
    setUploadDate(new Date());
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadDate(null);
  };

  const handleSubmit = () => {
    if (selectedFile) {
      navigate('/extract-receipt-details', { state: { file: selectedFile } });
    }
  };

  return (
    <Container size="md" py={60}>
      <Stack align="center" gap="xl">
        <Title order={1} className={styles.title}>
          Receipt Extractor
        </Title>

        {!selectedFile && (
          <Box className={styles.dropzoneBox}>
            <Dropzone
              openRef={openRef}
              onDrop={handleFile}
              accept={["image/png", "image/jpeg"]}
              maxSize={5 * 1024 ** 2}
              maxFiles={1}
              multiple={false}
              className={styles.dropzoneInner}
              
            >
              <Stack align="center" gap="xs" className={styles.dropzoneStack}>
                <IconCloudUpload size={56} className={styles.iconCloudUpload} />
                <Button
                  onClick={() => openRef.current?.()}
                  variant="outline"
                  size="md"
                  radius="md"
                  className={styles.uploadButton}
                >
                  Choose file to Upload
                </Button>
                <Text size="sm" c="dimmed" className={styles.dropzoneText}>
                  or
                </Text>
                <Text size="sm" c="dimmed" className={styles.dropzoneText}>
                  drag and drop file here
                </Text>
              </Stack>
            </Dropzone>
          </Box>
        )}

        {selectedFile && (
          <Stack align="center" gap="xl" className={styles.previewStack}>
            <Paper
              withBorder
              p="md"
              radius="md"
              className={styles.previewPaper}
            >
              <Group gap="md" align="center" className={styles.previewStack}>
                <Center>
                  <IconFile size={48} />
                </Center>
                <Stack gap={0} className={styles.genStack}>
                  <Text fw={600} size="lg" className={styles.previewFileName}>
                    {selectedFile.name}
                  </Text>
                  <Text size="xs" c="dimmed">
                    Extension: {selectedFile.name.split('.').pop()?.toLowerCase() || 'unknown'}
                  </Text>
                  <Text size="xs" c="dimmed">
                    Size: {(selectedFile.size / 1024).toFixed(1)} KB
                  </Text>
                  <Text size="xs" c="dimmed">
                    Uploaded by User
                  </Text>
                  <Text size="xs" c="dimmed">
                    Uploaded on{' '}
                    {uploadDate &&
                      uploadDate.toLocaleString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                  </Text>
                </Stack>
                <Button
                  variant="subtle"
                  color="gray"
                  size="xs"
                  onClick={handleCancel}
                  className={styles.previewButton}
                >
                  ×
                </Button>
              </Group>
            </Paper>
            <Button
              onClick={handleSubmit}
              variant="outline"
              size="md"
              radius="md"
              className={styles.extractButton}
            >
              Extract Receipts Contents
            </Button>
          </Stack>
        )}
      </Stack>
    </Container>
  );
}
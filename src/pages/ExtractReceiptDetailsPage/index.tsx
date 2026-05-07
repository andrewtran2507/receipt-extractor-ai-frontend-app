import { useEffect, useState } from 'react';
import {
  Button,
  Container,
  Stack,
  Text,
  Title,
  Paper,
  Image,
  ScrollArea,
  Alert,
  Divider,
  Group,
  Progress,
} from '@mantine/core';
import IconAlertCircle from '@tabler/icons-react/dist/esm/icons/IconAlertCircle';
import { useNavigate, useLocation } from 'react-router-dom';
import { apiUrl, TReceiptExtractionResponse } from './ExtractReceiptDetailsPage.module';
import styles from './ExtractReceiptDetailsPage.module.css';

export default function ExtractReceiptDetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { file } = (location.state || {}) as { file?: File };
  const [view, setView] = useState<'extracting' | 'error' | 'result'>('extracting');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TReceiptExtractionResponse | null>(null);

  // Submit file for extraction on mount
  const extract = async (file: File) => {
    setView('extracting');
    setError(null);
    try {
      const formData = new FormData();
      formData.append('receiptImage', file);
      const response = await fetch(`${apiUrl}/receipt-extractor/extract`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Extraction failed. Please try again.');
      }

      const data: TReceiptExtractionResponse = await response.json();

      if (
        !data ||
        !data.imageUrl ||
        !data.date ||
        !data.currency ||
        !data.vendorName ||
        !Array.isArray(data.items) ||
        typeof data.total !== 'number'
      ) {
        throw new Error('Invalid response from server.');
      }

      setResult(data);
      setView('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred.');
      setView('error');
    }
  };

  useEffect(() => {
    if (!file) {
      navigate('/');
      return;
    }
    extract(file);
    // eslint-disable-next-line
  }, [file]);

  const handleRetry = () => {
    navigate('/');
  };

  if (!file) {
    return null;
  }

  return (
    <Container size="md" py={60}>
      <Stack align="center" gap="xl">
        <Title order={1} ta="center" className={styles.title}>
          Receipt Extractor
        </Title>
        {view === 'extracting' && (
          <Stack align="center" gap="md" className={styles.extractingStack}>
            <Text size="lg" className={styles.extractingText}>
              Extracting receipt contents...
            </Text>
            <Progress value={100} size="md" radius="xl" color="gray" striped className={styles.progressBar} />
          </Stack>
        )}
        {view === 'error' && (
          <Stack align="center" gap="md">
            <Alert color="red" icon={<IconAlertCircle />}>
              {error || 'An error occurred.'}
            </Alert>
            <Button onClick={handleRetry}>Start New Extraction</Button>
          </Stack>
        )}
        {view === 'result' && result && (
          <Group align="flex-start" justify="center" gap={48} className={styles.resultGroup}>
            <Paper withBorder p="md" radius="md" className={styles.imagePaper}>
              <Image
                src={result.imageUrl}
                alt="Receipt"
                w={280}
                fit="contain"
                radius="md"
                className={styles.receiptImage}
              />
              <Text ta="center" fw={600} className={styles.receiptImageLabel}>
                Receipt Image
              </Text>
            </Paper>
            <Paper withBorder p="md" radius="md" className={styles.detailsPaper}>
              <ScrollArea h={420}>
                <Stack gap="xs">
                  <Text fw={700} size="xl" className={styles.vendorName}>
                    {result.vendorName}
                  </Text>
                  <Text size="sm" c="dimmed">{result.date}</Text>
                  <Text size="sm" c="dimmed">{result.currency}</Text>
                  <Divider my="xs" />
                  {result.items.map((item, idx) => (
                    <Group key={idx} justify="space-between" align="flex-end" className={styles.itemGroup}>
                      <Text size="md">{item.name}</Text>
                      <Text size="md" fw={500}>${item.cost.toFixed(2)}</Text>
                    </Group>
                  ))}
                  <Divider my="xs" />
                  <Group justify="space-between" align="flex-end">
                    <Text size="md">GST/Tax</Text>
                    <Text size="md" fw={500}>${result.tax.toFixed(2)}</Text>
                  </Group>
                  <Divider my="xs" />
                  <Group justify="space-between" align="flex-end">
                    <Text fw={700} size="lg" className={styles.totalLabel}>Total</Text>
                    <Text fw={700} size="lg" className={styles.totalLabel}>${result.total.toFixed(2)}</Text>
                  </Group>
                </Stack>
              </ScrollArea>
              <Button mt="md" onClick={handleRetry} fullWidth>
                Start New Extraction
              </Button>
            </Paper>
          </Group>
        )}
      </Stack>
    </Container>
  );
}
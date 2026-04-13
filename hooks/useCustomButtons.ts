import { useState, useCallback, useEffect } from 'react';
import { AACButton } from '../data/types';
import {
  getCustomButtonsForCategory,
  saveCustomButton,
  deleteCustomButton,
} from '../services/storage';

export function useCustomButtons(category: string) {
  const [customButtons, setCustomButtons] = useState<AACButton[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    const buttons = await getCustomButtonsForCategory(category);
    setCustomButtons(buttons);
    setLoading(false);
  }, [category]);

  useEffect(() => {
    reload();
  }, [reload]);

  const addOrUpdate = useCallback(
    async (button: AACButton) => {
      await saveCustomButton(button);
      await reload();
    },
    [reload]
  );

  const remove = useCallback(
    async (id: string) => {
      await deleteCustomButton(id);
      await reload();
    },
    [reload]
  );

  return { customButtons, loading, addOrUpdate, remove, reload };
}

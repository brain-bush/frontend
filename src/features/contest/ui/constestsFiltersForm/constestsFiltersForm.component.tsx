'use client';

import { Button, Flex } from 'antd';
import { useAppDispatch } from '@/shared/model';
import { RHFInput, RHFRangePicker, IconText } from '@/shared/ui';
import { DownOutlined } from '@ant-design/icons';
import { type ContestsFilters, actions } from '@/entities/contest';
import { useCallback, useEffect, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { debounce } from 'lodash';
import Text from 'antd/es/typography/Text';
import styles from './constestsFiltersForm.module.scss';
import { ConstestsSortDropdown } from '../constestsSortDropdown';

export const ConstestsFiltersForm = () => {
  const dispatch = useAppDispatch();

  const methods = useForm({
    defaultValues: {
      search: '',
      date: { start: null, end: null },
    },
    mode: 'onChange',
    criteriaMode: 'all',
    shouldFocusError: true,
  });

  const { handleSubmit, watch } = methods;

  const handleApply = useCallback(
    (formData: ContestsFilters) => {
      dispatch(actions.setFilters(formData));
    },
    [dispatch]
  );

  const debouncedHandleApply = useMemo(
    () =>
      debounce((formData: ContestsFilters) => {
        handleApply(formData);
      }, 500),
    [handleApply]
  );

  useEffect(() => {
    const subscribtion = watch((formData) => {
      debouncedHandleApply(formData as ContestsFilters);
    });

    return () => {
      subscribtion.unsubscribe();
      debouncedHandleApply.cancel();
    };
  }, [watch, debouncedHandleApply]);

  return (
    <FormProvider {...methods}>
      <Flex
        vertical
        gap="middle"
        component="form"
        onSubmit={handleSubmit(handleApply)}>
        <Flex vertical gap="large">
          <Flex component="label" vertical gap="small">
            <Flex justify="space-between" align="center">
              <Text className={styles.searchLabel}>Поиск</Text>
              <ConstestsSortDropdown />
            </Flex>
            <RHFInput name="search" placeholder="ID или название" />
          </Flex>
          <Flex component="label" vertical gap="small">
            <IconText
              text="Дата"
              icon={<DownOutlined className={styles.icon} />}
            />
            <RHFRangePicker name="date" />
          </Flex>
        </Flex>
        <Button htmlType="submit" size="large" type="primary">
          Применить
        </Button>
      </Flex>
    </FormProvider>
  );
};

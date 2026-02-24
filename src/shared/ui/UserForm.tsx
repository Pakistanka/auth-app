import React from 'react';
import { Form, Input } from 'antd';
import { CreateUserDto, UpdateUserDto } from '@/shared/types/user';

interface UserFormProps {
  form: any;
  initialValues?: CreateUserDto | UpdateUserDto;
  showIdField?: boolean;
}

export const UserForm: React.FC<UserFormProps> = ({
  form,
  initialValues,
  showIdField = false,
}) => {
  const validateUrl = (_: any, value: string) => {
    if (!value) {
      return Promise.reject(new Error('Введите ссылку на аватарку'));
    }
    try {
      new URL(value);
      return Promise.resolve();
    } catch {
      return Promise.reject(new Error('Введите корректный URL'));
    }
  };

  return (
    <Form form={form} layout="vertical" initialValues={initialValues}>
      {showIdField && (
        <Form.Item label={<span style={{ fontWeight: 600 }}>id</span>} name="id">
          <Input disabled />
        </Form.Item>
      )}
      <Form.Item
        label={<span style={{ fontWeight: 600 }}>Имя</span>}
        name="name"
        rules={[{ required: true, message: 'Введите имя' }]}
        required={false}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label={<span style={{ fontWeight: 600 }}>Ссылка на аватарку</span>}
        name="avatar"
        rules={[{ validator: validateUrl }]}
      >
        <Input />
      </Form.Item>
    </Form>
  );
};
